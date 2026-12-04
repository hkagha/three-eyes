/**
 * The company's AI at work on candidates: analysing CVs and running online due diligence.
 * Work is queued and done one candidate at a time, by the scheduled run or while someone waits.
 * Every call is logged. Findings are proposals: a person accepts or dismisses each one.
 */
import { type Db, now, newId } from "../db";
import { type Scope, ensure, canManageJobs, canManagePeople } from "../scope";
import { candidateFilter, canAccessCandidate } from "./access";
import { auditStmt } from "./audit";
import { aiConfig, ddChoices } from "./settings";
import { randomToken, sha256 } from "../crypto";
import { readCvWithAi, analyseCv, researchCv, regionOf, type AiConfig, type AiReader, type AiAnalyser, type AiResearcher, type AnalysisResult, type Source } from "../ai";
import { PROMPT_VERSION } from "../ai/prompt";

export type JobKind = "analyse" | "research";
export interface AiDeps { analyse: AiAnalyser; research: AiResearcher }
export const realAi: AiDeps = { analyse: analyseCv, research: researchCv };

/* ------------------------------------------------------------------------------ Logging --- */

interface OpLog { companyId: string; candidateId?: string | null; task: "read" | "analyse" | "research" | "test"; cfg: AiConfig; status: "ok" | "error"; error?: string; inputChars: number; output?: unknown; userId?: string | null; startedAt: string }
export function logOpStmt(db: Db, o: OpLog, id = newId("aio")) {
  return db.prepare(
    `INSERT INTO ai_operations (id, company_id, candidate_id, task, provider, model, region, prompt_version, status, error, input_chars, output, requested_by, started_at, finished_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(id, o.companyId, o.candidateId ?? null, o.task, o.cfg.provider, o.cfg.model, o.cfg.region, PROMPT_VERSION[o.task], o.status, o.error?.slice(0, 500) ?? null, o.inputChars,
    o.output === undefined ? null : JSON.stringify(o.output).slice(0, 200_000), o.userId ?? null, o.startedAt, now());
}

/** Wraps a CV reader so every call is logged. */
export function loggedReader(db: Db, companyId: string, userId: string | null, read: AiReader = readCvWithAi, task: "read" | "test" = "read"): AiReader {
  return async (cfg, text) => {
    const startedAt = now();
    try {
      const out = await read(cfg, text);
      await logOpStmt(db, { companyId, task, cfg, status: "ok", inputChars: text.length, output: out, userId, startedAt }).run();
      return out;
    } catch (e) {
      await logOpStmt(db, { companyId, task, cfg, status: "error", error: String((e as Error).message ?? e), inputChars: text.length, userId, startedAt }).run();
      throw e;
    }
  };
}

export async function listOperations(db: Db, s: Scope, limit = 100) {
  ensure(canManagePeople(s));
  return (await db.prepare(
    `SELECT o.id, o.task, o.provider, o.model, o.region, o.prompt_version, o.status, o.error, o.input_chars, o.started_at, o.finished_at, c.name AS candidate, u.name AS user_name, u.email AS user_email
     FROM ai_operations o LEFT JOIN candidates c ON c.id = o.candidate_id LEFT JOIN users u ON u.id = o.requested_by
     WHERE o.company_id = ? ORDER BY o.started_at DESC LIMIT ?`,
  ).bind(s.companyId, limit).all<{ id: string; task: string; provider: string; model: string; region: string; prompt_version: string; status: string; error: string | null; input_chars: number; started_at: string; finished_at: string; candidate: string | null; user_name: string | null; user_email: string | null }>()).results;
}

/* -------------------------------------------------------------------- Approval countries --- */

const COUNTRY_WORDS: Record<string, RegExp> = {
  FI: /\b(finland|suomi|helsinki|helsingfors|espoo|tampere|vantaa|oulu|turku|åbo|jyväskylä|lahti|kuopio|pori|joensuu|lappeenranta|vaasa|rovaniemi)\b/i,
  SE: /\b(sweden|sverige|stockholm|göteborg|gothenburg|malmö|uppsala|västerås|örebro|linköping)\b/i,
  NO: /\b(norway|norge|oslo|bergen|trondheim|stavanger)\b/i,
  DK: /\b(denmark|danmark|copenhagen|københavn|aarhus|odense)\b/i,
  EE: /\b(estonia|eesti|tallinn|tartu)\b/i, LV: /\b(latvia|latvija|riga|rīga)\b/i, LT: /\b(lithuania|lietuva|vilnius|kaunas)\b/i, PL: /\b(poland|polska|warsaw|warszawa|kraków|krakow|wrocław|gdańsk)\b/i,
};
export async function consentCountries(db: Db): Promise<string[]> {
  const r = await db.prepare("SELECT value FROM platform_config WHERE key = 'consent_countries'").first<{ value: string }>();
  return (r?.value ?? "FI").split(",").map((x) => x.trim().toUpperCase()).filter(Boolean);
}
/** The approval is needed when the company is in such a country, or the candidate appears to live in one. */
export function needsApproval(countries: string[], companyCountry: string, candidateLocation: string) {
  return countries.includes(companyCountry) || countries.some((c) => COUNTRY_WORDS[c]?.test(candidateLocation));
}
export const CONSENT_TEXT_VERSION = "online-search-v1";
export const consentText = (company: string) => `I approve that ${company} researches the information in my CV online.`;

async function approved(db: Db, companyId: string, candidateId: string) {
  return !!(await db.prepare("SELECT 1 FROM candidate_consents WHERE company_id = ? AND candidate_id = ? AND kind = 'online_search' AND approved_at IS NOT NULL").bind(companyId, candidateId).first());
}

/* -------------------------------------------------------------------------------- Queue --- */

interface Cand { id: string; name: string; email: string; location: string }

/**
 * Queues work for the given candidates. Candidates who already have the same work waiting are
 * skipped. Online searches for people who must approve first wait for their approval.
 */
export async function queueWork(db: Db, s: Scope, candidateIds: string[], kind: JobKind, origin: string, appKey: string | undefined) {
  ensure(canManageJobs(s));
  const cfg = await aiConfig(db, s.companyId, appKey, kind);
  if (!cfg) return { error: kind === "research" ? "Online due diligence is off. An admin can turn it on in Settings, with an AI provider that has web search." : "AI analysis is off. An admin can connect an AI provider in Settings." } as const;
  const ids = [...new Set(candidateIds)].slice(0, 2000);
  if (!ids.length) return { queued: 0, waiting: 0, skipped: 0 } as const;
  const f = candidateFilter(s);
  const company = (await db.prepare("SELECT name, country FROM companies WHERE id = ?").bind(s.companyId).first<{ name: string; country: string }>())!;
  const choices = await ddChoices(db, s.companyId);
  const countries = kind === "research" && !choices.skipApproval ? await consentCountries(db) : [];
  let queued = 0, waiting = 0, skipped = 0;
  for (let i = 0; i < ids.length; i += 50) {
    const chunk = ids.slice(i, i + 50);
    const rows = (await db.prepare(
      `SELECT c.id, c.name, c.email, c.location FROM candidates c WHERE c.company_id = ? AND c.id IN (${chunk.map(() => "?").join(",")})${f.sql}`,
    ).bind(s.companyId, ...chunk, ...f.args).all<Cand>()).results;
    const open = new Set((await db.prepare(
      `SELECT candidate_id FROM ai_jobs WHERE company_id = ? AND kind = ? AND status IN ('queued','running','awaiting_approval') AND candidate_id IN (${chunk.map(() => "?").join(",")})`,
    ).bind(s.companyId, kind, ...chunk).all<{ candidate_id: string }>()).results.map((r) => r.candidate_id));
    skipped += chunk.length - rows.length;
    const stmts = [];
    const t = now();
    for (const c of rows) {
      if (open.has(c.id)) { skipped++; continue; }
      let status: "queued" | "awaiting_approval" = "queued";
      if (kind === "research" && needsApproval(countries, company.country, c.location) && !(await approved(db, s.companyId, c.id))) {
        status = "awaiting_approval";
        waiting++;
        if (c.email && !c.email.endsWith("@unknown.invalid")) {
          const token = randomToken(24);
          stmts.push(
            db.prepare("INSERT INTO candidate_consents (id, company_id, candidate_id, kind, token_hash, text_version, requested_at) VALUES (?, ?, ?, 'online_search', ?, ?, ?)").bind(newId("cns"), s.companyId, c.id, await sha256(token), CONSENT_TEXT_VERSION, t),
            db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), c.email, ...approvalEmail(company.name, c.name, `${origin}/approve/?t=${token}`), t),
          );
        }
      } else queued++;
      stmts.push(db.prepare("INSERT INTO ai_jobs (id, company_id, candidate_id, kind, status, requested_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(newId("aij"), s.companyId, c.id, kind, status, s.userId, t));
    }
    if (stmts.length) await db.batch(stmts);
  }
  await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: kind === "research" ? "due_diligence_requested" : "analysis_requested", entity: "company", entityId: s.companyId, detail: { queued, waiting, skipped } }).run();
  return { queued, waiting, skipped } as const;
}

/** Every candidate in the bank that this person can see and has no recent result of this kind. */
export async function bankCandidates(db: Db, s: Scope, kind: JobKind, freshDays = 90) {
  const f = candidateFilter(s);
  const recent = kind === "research"
    ? "SELECT candidate_id FROM dd_reports WHERE company_id = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?)"
    : "SELECT candidate_id FROM candidate_analysis WHERE company_id = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?)";
  return (await db.prepare(`SELECT c.id FROM candidates c WHERE c.company_id = ?${f.sql} AND c.id NOT IN (${recent}) LIMIT 2000`)
    .bind(s.companyId, ...f.args, s.companyId, `-${freshDays} days`).all<{ id: string }>()).results.map((r) => r.id);
}

export async function cancelWaiting(db: Db, s: Scope, candidateId: string) {
  ensure(canManageJobs(s));
  await db.prepare("UPDATE ai_jobs SET status = 'cancelled', finished_at = ? WHERE company_id = ? AND candidate_id = ? AND status IN ('queued','awaiting_approval')").bind(now(), s.companyId, candidateId).run();
}

/* ---------------------------------------------------------------------------- Processing --- */

interface Job { id: string; company_id: string; candidate_id: string; kind: JobKind; attempts: number; requested_by: string | null }

/**
 * Does the next queued job (optionally for one company or one candidate). Returns what it did,
 * or null when nothing was waiting. Jobs left running for 30 minutes are tried again, at most 3 times.
 */
export async function processNext(db: Db, appKey: string | undefined, deps: AiDeps = realAi, only: { companyId?: string; candidateId?: string } = {}) {
  await db.prepare("UPDATE ai_jobs SET status = CASE WHEN attempts >= 3 THEN 'error' ELSE 'queued' END, error = CASE WHEN attempts >= 3 THEN 'Stopped after three tries.' ELSE error END WHERE status = 'running' AND started_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-30 minutes')").run();
  const where = ["status = 'queued'"], args: unknown[] = [];
  if (only.companyId) { where.push("company_id = ?"); args.push(only.companyId); }
  if (only.candidateId) { where.push("candidate_id = ?"); args.push(only.candidateId); }
  const job = await db.prepare(`SELECT id, company_id, candidate_id, kind, attempts, requested_by FROM ai_jobs WHERE ${where.join(" AND ")} ORDER BY created_at LIMIT 1`).bind(...args).first<Job>();
  if (!job) return null;
  const claim = await db.prepare("UPDATE ai_jobs SET status = 'running', attempts = attempts + 1, started_at = ? WHERE id = ? AND status = 'queued'").bind(now(), job.id).run();
  if (!claim.meta.changes) return { job: job.id, status: "taken" as const };
  const cfg = await aiConfig(db, job.company_id, appKey, job.kind);
  if (!cfg) {
    await finish(db, job.id, "error", "The company's AI is not set up for this task any more.");
    return { job: job.id, status: "error" as const };
  }
  try {
    if (job.kind === "analyse") await runAnalysis(db, job, cfg, deps.analyse);
    else await runResearch(db, job, cfg, deps.research);
    await finish(db, job.id, "done");
    return { job: job.id, status: "done" as const };
  } catch (e) {
    const msg = String((e as Error).message ?? e);
    await finish(db, job.id, job.attempts + 1 >= 3 ? "error" : "queued", msg);
    return { job: job.id, status: "error" as const, error: msg };
  }
}

async function finish(db: Db, id: string, status: string, error: string | null = null) {
  await db.prepare("UPDATE ai_jobs SET status = ?, error = ?, finished_at = ? WHERE id = ?").bind(status, error?.slice(0, 500) ?? null, now(), id).run();
}

async function cvOf(db: Db, companyId: string, candidateId: string) {
  const c = await db.prepare("SELECT id, name, email, location, headline, links FROM candidates WHERE id = ? AND company_id = ?").bind(candidateId, companyId).first<{ id: string; name: string; email: string; location: string; headline: string; links: string }>();
  if (!c) throw new Error("The candidate no longer exists.");
  const doc = await db.prepare("SELECT text_content FROM cv_documents WHERE candidate_id = ? AND company_id = ? ORDER BY created_at DESC LIMIT 1").bind(candidateId, companyId).first<{ text_content: string }>();
  const lines = (await db.prepare("SELECT id, kind, title, organisation, period FROM cv_lines WHERE candidate_id = ? AND company_id = ? ORDER BY position").bind(candidateId, companyId).all<{ id: string; kind: string; title: string; organisation: string; period: string }>()).results;
  return { ...c, text: doc?.text_content ?? "", lines, answers: await answersText(db, companyId, candidateId) };
}

/** The candidate's answers to the company's questions, and the text of documents they sent, for the AI to take into account. */
export async function answersText(db: Db, companyId: string, candidateId: string) {
  const qs = (await db.prepare("SELECT id, round, question, answer FROM clarifications WHERE candidate_id = ? AND company_id = ? AND status = 'answered' ORDER BY round, answered_at").bind(candidateId, companyId).all<{ id: string; round: number; question: string; answer: string | null }>()).results;
  if (!qs.length) return "";
  const docs = (await db.prepare("SELECT clarification_id, filename, text_content FROM clarification_files WHERE candidate_id = ? AND company_id = ? ORDER BY created_at").bind(candidateId, companyId).all<{ clarification_id: string; filename: string; text_content: string }>()).results;
  return qs.map((q) => {
    const d = docs.filter((x) => x.clarification_id === q.id);
    return [`Round ${q.round}. Question: ${q.question}`, `Answer: ${q.answer || "(no written answer)"}`,
      ...d.map((x) => `Document "${x.filename}": ${x.text_content ? x.text_content.slice(0, 4000) : "(an image or scanned file; its text could not be read)"}`)].join("\n");
  }).join("\n\n").slice(0, 20_000);
}

async function runAnalysis(db: Db, job: Job, cfg: AiConfig, analyse: AiAnalyser) {
  const cv = await cvOf(db, job.company_id, job.candidate_id);
  if (!cv.text && !cv.lines.length) throw new Error("There is no CV text to analyse.");
  const startedAt = now(), opId = newId("aio");
  let a: AnalysisResult;
  try {
    a = await analyse(cfg, { text: cv.text, name: cv.name, lines: cv.lines });
  } catch (e) {
    await logOpStmt(db, { companyId: job.company_id, candidateId: job.candidate_id, task: "analyse", cfg, status: "error", error: String((e as Error).message ?? e), inputChars: cv.text.length, userId: job.requested_by, startedAt }, opId).run();
    throw e;
  }
  const flags = a.flags.map((f) => ({ ...f, line_id: f.line > 0 ? cv.lines[f.line - 1]?.id ?? null : null }));
  await db.batch([
    logOpStmt(db, { companyId: job.company_id, candidateId: job.candidate_id, task: "analyse", cfg, status: "ok", inputChars: cv.text.length, output: a, userId: job.requested_by, startedAt }, opId),
    db.prepare(
      `INSERT INTO candidate_analysis (candidate_id, company_id, summary, years_experience, seniority, highest_education, average_tenure_months, gaps, industries, suggested_titles, flags, operation_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (candidate_id) DO UPDATE SET summary = excluded.summary, years_experience = excluded.years_experience, seniority = excluded.seniority,
         highest_education = excluded.highest_education, average_tenure_months = excluded.average_tenure_months, gaps = excluded.gaps, industries = excluded.industries,
         suggested_titles = excluded.suggested_titles, flags = excluded.flags, operation_id = excluded.operation_id, created_at = excluded.created_at`,
    ).bind(job.candidate_id, job.company_id, a.summary, a.years_experience, a.seniority, a.highest_education, a.average_tenure_months,
      JSON.stringify(a.gaps), JSON.stringify(a.industries.slice(0, 5)), JSON.stringify(a.suggested_titles.slice(0, 5)), JSON.stringify(flags), opId, now()),
  ]);
}

async function runResearch(db: Db, job: Job, cfg: AiConfig, research: AiResearcher) {
  const cv = await cvOf(db, job.company_id, job.candidate_id);
  if (!cv.lines.length) throw new Error("The CV has no lines to check. Read the CV with AI first, or add its lines.");
  const startedAt = now(), opId = newId("aio");
  const choices = await ddChoices(db, job.company_id);
  let r: Awaited<ReturnType<AiResearcher>>;
  try {
    r = await research(cfg, cv, { full: choices.full, criminal: choices.criminal, privateLife: choices.privateLife });
  } catch (e) {
    await logOpStmt(db, { companyId: job.company_id, candidateId: job.candidate_id, task: "research", cfg, status: "error", error: String((e as Error).message ?? e), inputChars: cv.text.length, userId: job.requested_by, startedAt }, opId).run();
    throw e;
  }
  const reportId = newId("ddr"), t = now();
  const company = (await db.prepare("SELECT name FROM companies WHERE id = ?").bind(job.company_id).first<{ name: string }>())!;
  const byLine = new Map(r.findings.map((f) => [f.line, f]));
  const stmts = [
    logOpStmt(db, { companyId: job.company_id, candidateId: job.candidate_id, task: "research", cfg, status: "ok", inputChars: cv.text.length, output: r, userId: job.requested_by, startedAt }, opId),
    db.prepare("INSERT INTO dd_reports (id, company_id, candidate_id, job_id, profile_summary, searched, profile, scope, operation_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(reportId, job.company_id, job.candidate_id, job.id, r.profile_summary, JSON.stringify(r.searched.slice(0, 40)), JSON.stringify(choices.full ? r.profile.slice(0, 40) : []), choices.full ? "full" : "cv", opId, t),
    ...cv.lines.map((l, i) => {
      const f = byLine.get(i + 1);
      return db.prepare("INSERT INTO dd_findings (id, report_id, company_id, candidate_id, line_id, statement, verdict, explanation, sources, position) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(newId("ddf"), reportId, job.company_id, job.candidate_id, l.id, [l.title, l.organisation, l.period].filter(Boolean).join(", "),
          f?.verdict ?? "not_found", f?.explanation ?? "The AI returned no finding for this line.", JSON.stringify((f?.sources ?? []).slice(0, 8)), i);
    }),
    auditStmt(db, { actor: job.requested_by, companyId: job.company_id, action: "due_diligence_done", entity: "candidate", entityId: job.candidate_id, detail: { report: reportId, provider: cfg.provider, model: cfg.model, region: regionOf(cfg.provider, cfg.region)?.label } }),
  ];
  // The candidate is told afterwards that their CV was checked online (GDPR Art. 14).
  if (!choices.skipNotice && cv.email && !cv.email.endsWith("@unknown.invalid")) {
    stmts.push(
      db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), cv.email, ...searchNotice(company.name, cv.name, choices), t),
      db.prepare("UPDATE dd_reports SET notice_sent_at = ? WHERE id = ?").bind(t, reportId),
    );
  }
  await db.batch(stmts);
}

/* -------------------------------------------------------------------------- Reading back --- */

export interface Flag { line: number; line_id: string | null; reason: string; severity: "low" | "medium" | "high"; question: string }
export interface ProfileEntry { topic: string; finding: string; concern: boolean; sources: Source[] }
export const TOPIC_LABEL: Record<string, string> = { identity: "Identity", career: "Career online", companies: "Companies and board roles", publications: "Publications and public work", media: "News and media", social: "Social media and online presence", reputation: "Reputation", other: "Other" };
export interface Finding { id: string; line_id: string | null; statement: string; verdict: "supported" | "partly" | "contradicted" | "not_found"; explanation: string; sources: Source[]; review: "pending" | "accepted" | "dismissed"; reviewed_at: string | null; reviewer: string | null }

export async function candidateAi(db: Db, s: Scope, candidateId: string) {
  if (!(await canAccessCandidate(db, s, candidateId))) return null;
  const a = await db.prepare("SELECT a.*, o.provider, o.model FROM candidate_analysis a LEFT JOIN ai_operations o ON o.id = a.operation_id WHERE a.candidate_id = ? AND a.company_id = ?").bind(candidateId, s.companyId).first<Record<string, unknown>>();
  const report = await db.prepare("SELECT r.id, r.profile_summary, r.searched, r.profile, r.scope, r.notice_sent_at, r.created_at, o.provider, o.model, o.region FROM dd_reports r LEFT JOIN ai_operations o ON o.id = r.operation_id WHERE r.company_id = ? AND r.candidate_id = ? ORDER BY r.created_at DESC LIMIT 1")
    .bind(s.companyId, candidateId).first<{ id: string; profile_summary: string; searched: string; profile: string; scope: string; notice_sent_at: string | null; created_at: string; provider: string | null; model: string | null; region: string | null }>();
  const findings = report ? (await db.prepare("SELECT f.id, f.line_id, f.statement, f.verdict, f.explanation, f.sources, f.review, f.reviewed_at, u.name AS reviewer FROM dd_findings f LEFT JOIN users u ON u.id = f.reviewed_by WHERE f.report_id = ? AND f.company_id = ? ORDER BY f.position")
    .bind(report.id, s.companyId).all<Omit<Finding, "sources"> & { sources: string }>()).results.map((f) => ({ ...f, sources: JSON.parse(f.sources) as Source[] })) : [];
  const jobs = (await db.prepare("SELECT kind, status, error, created_at, finished_at FROM ai_jobs WHERE company_id = ? AND candidate_id = ? ORDER BY created_at DESC LIMIT 6").bind(s.companyId, candidateId).all<{ kind: JobKind; status: string; error: string | null; created_at: string; finished_at: string | null }>()).results;
  const latest = (k: JobKind) => jobs.find((j) => j.kind === k) ?? null;
  return {
    analysis: a ? {
      summary: String(a.summary), years_experience: a.years_experience as number | null, seniority: String(a.seniority), highest_education: String(a.highest_education),
      average_tenure_months: a.average_tenure_months as number | null, gaps: JSON.parse(String(a.gaps)) as { start: string; end: string; months: number }[],
      industries: JSON.parse(String(a.industries)) as string[], suggested_titles: JSON.parse(String(a.suggested_titles)) as string[], flags: JSON.parse(String(a.flags)) as Flag[],
      created_at: String(a.created_at), provider: a.provider as string | null, model: a.model as string | null,
    } : null,
    report: report ? { ...report, searched: JSON.parse(report.searched) as string[], profile: JSON.parse(report.profile) as ProfileEntry[], findings } : null,
    analyseJob: latest("analyse"), researchJob: latest("research"),
  };
}

export async function reviewFinding(db: Db, s: Scope, findingId: string, decision: "accepted" | "dismissed" | "pending") {
  ensure(canManageJobs(s));
  const f = await db.prepare("SELECT candidate_id, verdict FROM dd_findings WHERE id = ? AND company_id = ?").bind(findingId, s.companyId).first<{ candidate_id: string; verdict: string }>();
  if (!f || !(await canAccessCandidate(db, s, f.candidate_id))) return false;
  const t = now();
  await db.batch([
    db.prepare("UPDATE dd_findings SET review = ?, reviewed_by = ?, reviewed_at = ? WHERE id = ? AND company_id = ?").bind(decision, decision === "pending" ? null : s.userId, decision === "pending" ? null : t, findingId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "finding_reviewed", entity: "candidate", entityId: f.candidate_id, detail: { finding: findingId, verdict: f.verdict, decision } }),
  ]);
  return true;
}

/** Due diligence state per candidate, for the CV bank list. */
export async function ddStates(db: Db, companyId: string, candidateIds: string[]) {
  const out = new Map<string, { verdicts: Record<string, number>; status: string | null }>();
  if (!candidateIds.length) return out;
  const q = candidateIds.map(() => "?").join(",");
  const rows = (await db.prepare(
    `SELECT f.candidate_id, f.verdict, COUNT(*) AS n FROM dd_findings f
     JOIN (SELECT candidate_id, MAX(created_at) AS m FROM dd_reports WHERE company_id = ? AND candidate_id IN (${q}) GROUP BY candidate_id) last ON last.candidate_id = f.candidate_id
     JOIN dd_reports r ON r.id = f.report_id AND r.created_at = last.m
     WHERE f.company_id = ? GROUP BY f.candidate_id, f.verdict`,
  ).bind(companyId, ...candidateIds, companyId).all<{ candidate_id: string; verdict: string; n: number }>()).results;
  for (const r of rows) {
    const e = out.get(r.candidate_id) ?? { verdicts: {}, status: null };
    e.verdicts[r.verdict] = r.n; out.set(r.candidate_id, e);
  }
  const jobs = (await db.prepare(`SELECT candidate_id, status FROM ai_jobs WHERE company_id = ? AND kind = 'research' AND status IN ('queued','running','awaiting_approval','error') AND candidate_id IN (${q}) ORDER BY created_at`).bind(companyId, ...candidateIds).all<{ candidate_id: string; status: string }>()).results;
  for (const j of jobs) { const e = out.get(j.candidate_id) ?? { verdicts: {}, status: null }; e.status = j.status; out.set(j.candidate_id, e); }
  return out;
}

export async function queueCounts(db: Db, companyId: string) {
  return (await db.prepare("SELECT kind, status, COUNT(*) AS n FROM ai_jobs WHERE company_id = ? AND status IN ('queued','running','awaiting_approval') GROUP BY kind, status").bind(companyId).all<{ kind: JobKind; status: string; n: number }>()).results;
}

/* ------------------------------------------------------------------------------ Approval --- */

export async function approvalByToken(db: Db, token: string) {
  if (!token || token.length > 100) return null;
  return db.prepare(
    `SELECT k.id, k.approved_at, k.company_id, k.candidate_id, co.name AS company, c.name AS candidate FROM candidate_consents k
     JOIN companies co ON co.id = k.company_id JOIN candidates c ON c.id = k.candidate_id WHERE k.token_hash = ?`,
  ).bind(await sha256(token)).first<{ id: string; approved_at: string | null; company_id: string; candidate_id: string; company: string; candidate: string }>();
}

export async function approveSearch(db: Db, token: string, ip: string) {
  const k = await approvalByToken(db, token);
  if (!k) return null;
  if (k.approved_at) return k;
  const t = now();
  await db.batch([
    db.prepare("UPDATE candidate_consents SET approved_at = ?, approved_ip = ? WHERE id = ? AND approved_at IS NULL").bind(t, ip.slice(0, 64), k.id),
    db.prepare("UPDATE ai_jobs SET status = 'queued' WHERE company_id = ? AND candidate_id = ? AND kind = 'research' AND status = 'awaiting_approval'").bind(k.company_id, k.candidate_id),
    auditStmt(db, { companyId: k.company_id, action: "online_search_approved", entity: "candidate", entityId: k.candidate_id, detail: { text_version: CONSENT_TEXT_VERSION } }),
  ]);
  return { ...k, approved_at: t };
}

/* -------------------------------------------------------------------------------- Emails --- */

function approvalEmail(company: string, name: string, link: string): [string, string] {
  const first = name.split(" ")[0] || name;
  return [
    `${company} asks for your approval`,
    `Hello ${first},

${company} is considering you for a role and would like to check the information in your CV against public online sources, such as company registers, school websites and professional profiles. In your country this needs your approval first.

To approve, open this link and confirm:
${link}

If you don't approve, nothing is searched. Your application is not affected by your answer.

${company}
Sent through Three Eyes`,
  ];
}

export function searchNotice(company: string, name: string, c: { full: boolean; criminal: boolean; privateLife: boolean } = { full: false, criminal: false, privateLife: false }): [string, string] {
  const first = name.split(" ")[0] || name;
  const scope = c.full
    ? "the statements in your CV and your public online presence, such as company registers, school websites, professional profiles, publications, news and public social media"
    : "the statements in your CV and your public professional presence, such as company registers, school websites and professional profiles";
  const excluded = ["health", "ethnic origin", "beliefs", "politics", "union membership", "sexual orientation", ...(c.criminal ? [] : ["criminal records"]), ...(c.privateLife ? [] : ["family and private life"])];
  return [
    `${company} checked your CV against public sources`,
    `Hello ${first},

${company} checked the information in your CV against public online sources. The search used the AI service that ${company} has chosen, and a person at ${company} reviews what was found.

What was looked at: ${scope}. Information about ${excluded.slice(0, -1).join(", ")} or ${excluded[excluded.length - 1]} is not collected.
Why: to confirm the information you gave in your application, based on ${company}'s legitimate interest in recruiting.
How long: the findings are kept with your CV and deleted at the same time.

You can ask ${company} to see what was found, to correct it or to delete it, and you can object to the check. You can also complain to your national data protection authority.

${company}
Sent through Three Eyes`,
  ];
}

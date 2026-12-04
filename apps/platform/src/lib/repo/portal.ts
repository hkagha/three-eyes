/**
 * The candidate's own page at one company, opened with an emailed link: application status,
 * questions from the recruiter, a new CV, the keep-in-bank choice, a copy of their data and
 * requests for deletion or correction. Also the company side of clarifications and requests.
 */
import { type Db, type Stmt, newId, now } from "../db";
import type { Files } from "../files";
import { type Scope, ensure, canManageJobs, canManagePeople } from "../scope";
import { randomToken, sha256 } from "../crypto";
import { auditStmt } from "./audit";
import { canAccessCandidate } from "./access";
import { reindexStmts } from "./search";
import { sniffCv, safeName, MAX_CV_BYTES } from "./documents";
import { cleanText } from "../cv-parse";

const LINK_DAYS = 90;
const send = (db: Db, to: string, mail: [string, string], t = now()) =>
  db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, mail[0], mail[1], t);

export async function newLinkStmt(db: Db, companyId: string, candidateId: string) {
  const token = randomToken(24);
  const t = new Date();
  return {
    token,
    stmt: db.prepare("INSERT INTO candidate_links (token_hash, company_id, candidate_id, created_at, expires_at) VALUES (?, ?, ?, ?, ?)")
      .bind(await sha256(token), companyId, candidateId, t.toISOString(), new Date(t.getTime() + LINK_DAYS * 86400_000).toISOString()),
  };
}

/* ------------------------------------------------------------------------------ Emails --- */

const firstName = (n: string) => n.split(" ")[0] || n;
const contactLine = (company: { name: string; privacyContact?: string }) =>
  company.privacyContact ? `write to ${company.privacyContact}` : `contact ${company.name}`;

export function applicationEmail(company: { name: string; privacyContact: string; retentionMonths: number; bankMode: "ask" | "notify" }, name: string, job: string, consent: string, link: string): [string, string] {
  const bank = company.bankMode === "ask"
    ? consent === "yes"
      ? `You chose to stay in our CV bank after this process, so we can contact you about other roles for ${company.retentionMonths} months. You can change this on your page.`
      : "You chose not to stay in our CV bank. When this process ends, we delete your details. You can change this on your page."
    : `After this process we keep your details in our CV bank for ${company.retentionMonths} months, to contact you about other roles. You can ask us to delete them sooner on your page.`;
  return [
    `Your application for ${job}`,
    `Hello ${firstName(name)},

Thank you for applying for ${job} at ${company.name}. We have your application and will be in touch.

Your page shows the status of your application, any questions we have about your CV, and your choices about your data:
${link}
The link works for ${LINK_DAYS} days. You can get a new one on the same page.

About your data
What we keep: your CV, the answers you gave and our notes on your application.
Why: to assess your application. Three Eyes hosts the recruitment platform for us in the EU.
${bank}
You can ask to see, correct or delete your data at any time on your page, or ${contactLine(company)}. You can also complain to your national data protection authority.

${company.name}
Sent through Three Eyes`,
  ];
}

export function alreadyAppliedEmail(company: string, name: string, job: string, link: string): [string, string] {
  return [`You have already applied for ${job}`, `Hello ${firstName(name)},

Someone tried to apply for ${job} at ${company} with this email address, but you have already applied. If it was you, nothing more is needed. Your page shows the status of your application:
${link}

If it wasn't you, you can ignore this email.

${company}
Sent through Three Eyes`];
}

function clarificationEmail(company: string, name: string, n: number, link: string): [string, string] {
  return [`${company} has ${n === 1 ? "a question" : `${n} questions`} about your CV`, `Hello ${firstName(name)},

${company} would like to know a little more about ${n === 1 ? "one point" : "some points"} in your CV. You can answer on your page:
${link}

Your answers go to the people at ${company} who work on your application. Answering is up to you, and you can write as much or as little as you like.

${company}
Sent through Three Eyes`];
}

function bankAskEmail(company: string, name: string, months: number, link: string): [string, string] {
  return [`May ${company} keep your CV?`, `Hello ${firstName(name)},

Your application process at ${company} has ended. We would like to keep your CV in our CV bank for ${months} months, so we can contact you when a role fits you.

Please tell us on your page whether we may keep it:
${link}

If you don't answer within 30 days, we delete your details.

${company}
Sent through Three Eyes`];
}

function linksEmail(entries: { company: string; link: string }[]): [string, string] {
  return [entries.length === 1 ? `Your link to ${entries[0].company}` : "Your links to your applications", `Hello,

You asked for a new link to your page. ${entries.length === 1 ? "Here it is:" : "You have applications at these companies:"}

${entries.map((e) => `${e.company}\n${e.link}`).join("\n\n")}

Each link works for ${LINK_DAYS} days. If you didn't ask for this, you can ignore this email.

Sent through Three Eyes`];
}

/* ---------------------------------------------------------------------- Candidate side --- */

export interface Portal {
  token: string; companyId: string; candidateId: string; company: string; privacyContact: string; bankMode: "ask" | "notify"; retentionMonths: number;
  name: string; email: string; phone: string | null; location: string; bankConsent: "unknown" | "yes" | "no";
  applications: { id: string; job: string; stage: string; created_at: string; stage_changed_at: string }[];
  questions: { id: string; question: string; answer: string | null; status: string; sent_at: string | null; line: string | null }[];
  cv: { filename: string; created_at: string } | null;
  requests: { kind: string; status: string; created_at: string; reply: string }[];
}

export const STAGE_FOR_CANDIDATE: Record<string, string> = {
  applied: "Received", screening: "In review", interview: "Interview", offer: "Offer", hired: "Hired", rejected: "Not selected", withdrawn: "Withdrawn",
};

export async function portal(db: Db, token: string): Promise<Portal | null> {
  if (!token || token.length > 80) return null;
  const hash = await sha256(token);
  const k = await db.prepare(
    `SELECT l.company_id, l.candidate_id, co.name AS company, COALESCE(cs.privacy_contact, '') AS privacy_contact, COALESCE(cs.bank_consent_mode, 'ask') AS bank_mode, COALESCE(cs.retention_months, 6) AS retention_months,
            c.name, c.email, c.phone, c.location, c.bank_consent
     FROM candidate_links l JOIN companies co ON co.id = l.company_id JOIN candidates c ON c.id = l.candidate_id AND c.company_id = l.company_id
     LEFT JOIN company_settings cs ON cs.company_id = l.company_id
     WHERE l.token_hash = ? AND l.expires_at > ?`,
  ).bind(hash, now()).first<{ company_id: string; candidate_id: string; company: string; privacy_contact: string; bank_mode: "ask" | "notify"; retention_months: number; name: string; email: string; phone: string | null; location: string; bank_consent: "unknown" | "yes" | "no" }>();
  if (!k) return null;
  const [apps, qs, cv, reqs] = await Promise.all([
    db.prepare("SELECT a.id, j.title AS job, a.stage, a.created_at, a.stage_changed_at FROM applications a JOIN jobs j ON j.id = a.job_id WHERE a.candidate_id = ? AND a.company_id = ? ORDER BY a.created_at DESC").bind(k.candidate_id, k.company_id).all<Portal["applications"][number]>(),
    db.prepare("SELECT q.id, q.question, q.answer, q.status, q.sent_at, l.title AS line FROM clarifications q LEFT JOIN cv_lines l ON l.id = q.line_id WHERE q.candidate_id = ? AND q.company_id = ? AND q.status IN ('sent','answered') ORDER BY q.sent_at").bind(k.candidate_id, k.company_id).all<Portal["questions"][number]>(),
    db.prepare("SELECT filename, created_at FROM cv_documents WHERE candidate_id = ? AND company_id = ? ORDER BY created_at DESC LIMIT 1").bind(k.candidate_id, k.company_id).first<{ filename: string; created_at: string }>(),
    db.prepare("SELECT kind, status, created_at, reply FROM data_requests WHERE candidate_id = ? AND company_id = ? ORDER BY created_at DESC LIMIT 10").bind(k.candidate_id, k.company_id).all<Portal["requests"][number]>(),
  ]);
  await db.prepare("UPDATE candidate_links SET last_used_at = ? WHERE token_hash = ?").bind(now(), hash).run();
  return {
    token, companyId: k.company_id, candidateId: k.candidate_id, company: k.company, privacyContact: k.privacy_contact, bankMode: k.bank_mode, retentionMonths: k.retention_months,
    name: k.name, email: k.email, phone: k.phone, location: k.location, bankConsent: k.bank_consent,
    applications: apps.results, questions: qs.results, cv: cv ?? null, requests: reqs.results,
  };
}

const touch = (db: Db, p: Portal, t: string) => db.prepare("UPDATE candidates SET last_activity_at = ? WHERE id = ? AND company_id = ?").bind(t, p.candidateId, p.companyId);

export async function answerQuestion(db: Db, p: Portal, id: string, answer: string) {
  const a = answer.trim().slice(0, 4000);
  if (!a) return { error: "Write your answer first." };
  const q = p.questions.find((x) => x.id === id);
  if (!q) return { error: "This question is no longer open." };
  const t = now();
  await db.batch([
    db.prepare("UPDATE clarifications SET answer = ?, status = 'answered', answered_at = ? WHERE id = ? AND candidate_id = ? AND company_id = ?").bind(a, t, id, p.candidateId, p.companyId),
    touch(db, p, t),
    auditStmt(db, { companyId: p.companyId, action: "clarification_answered", entity: "candidate", entityId: p.candidateId, detail: { question: id } }),
  ]);
  return { ok: true as const };
}

export async function setBankConsent(db: Db, p: Portal, keep: boolean) {
  const t = now();
  await db.batch([
    db.prepare("UPDATE candidates SET bank_consent = ?, bank_consent_at = ?, last_activity_at = ? WHERE id = ? AND company_id = ?").bind(keep ? "yes" : "no", t, t, p.candidateId, p.companyId),
    auditStmt(db, { companyId: p.companyId, action: "bank_consent_changed", entity: "candidate", entityId: p.candidateId, detail: { keep } }),
  ]);
  return { ok: true as const };
}

export async function withdraw(db: Db, p: Portal, applicationId: string) {
  const app = p.applications.find((a) => a.id === applicationId);
  if (!app || ["hired", "rejected", "withdrawn"].includes(app.stage)) return { error: "This application can't be withdrawn." };
  const t = now();
  await db.batch([
    db.prepare("UPDATE applications SET stage = 'withdrawn', stage_changed_at = ? WHERE id = ? AND candidate_id = ? AND company_id = ?").bind(t, applicationId, p.candidateId, p.companyId),
    touch(db, p, t),
    auditStmt(db, { companyId: p.companyId, action: "application_withdrawn_by_candidate", entity: "application", entityId: applicationId }),
  ]);
  return { ok: true as const };
}

export async function replaceCv(db: Db, files: Files, p: Portal, f: { name: string; bytes: Uint8Array; text: string }) {
  if (!f.bytes.byteLength) return { error: "Choose your CV." };
  if (f.bytes.byteLength > MAX_CV_BYTES) return { error: "Your CV is larger than 10 MB." };
  const mime = sniffCv(f.bytes);
  if (!mime) return { error: "Upload your CV as a PDF or Word (.docx) file." };
  const id = newId("doc"), t = now();
  const key = `companies/${p.companyId}/candidates/${p.candidateId}/cv/${id}`;
  await files.put(key, f.bytes, { httpMetadata: { contentType: mime } });
  await db.batch([
    db.prepare("INSERT INTO cv_documents (id, company_id, candidate_id, storage_key, filename, mime_type, size_bytes, text_content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, p.companyId, p.candidateId, key, safeName(f.name), mime, f.bytes.byteLength, cleanText(f.text), t),
    touch(db, p, t),
    ...reindexStmts(db, p.companyId, p.candidateId),
    auditStmt(db, { companyId: p.companyId, action: "cv_uploaded_by_candidate", entity: "candidate", entityId: p.candidateId, detail: { document: id } }),
  ]);
  return { ok: true as const };
}

export async function requestData(db: Db, p: Portal, kind: string, message: string) {
  if (kind !== "delete" && kind !== "correct" && kind !== "copy") return { error: "Choose what you'd like." };
  const msg = message.trim().slice(0, 2000);
  if (kind === "correct" && msg.length < 5) return { error: "Tell us what should be corrected." };
  if (await db.prepare("SELECT 1 AS x FROM data_requests WHERE candidate_id = ? AND company_id = ? AND kind = ? AND status = 'open'").bind(p.candidateId, p.companyId, kind).first()) return { error: "You already have a request like this open. We'll answer it soon." };
  const t = new Date();
  const due = new Date(t.getTime() + 30 * 86400_000).toISOString();
  const id = newId("dsr");
  await db.batch([
    db.prepare("INSERT INTO data_requests (id, company_id, candidate_id, kind, message, created_at, due_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(id, p.companyId, p.candidateId, kind, msg, t.toISOString(), due),
    auditStmt(db, { companyId: p.companyId, action: "data_request_received", entity: "candidate", entityId: p.candidateId, detail: { request: id, kind } }),
  ]);
  return { ok: true as const };
}

/** The data the candidate gave, and where it stands, as JSON. The full copy, including notes, is a request. */
export async function exportData(db: Db, p: Portal) {
  const [lines, answers, letters] = await Promise.all([
    db.prepare("SELECT kind, title, organisation, period, status FROM cv_lines WHERE candidate_id = ? AND company_id = ? ORDER BY position").bind(p.candidateId, p.companyId).all(),
    db.prepare("SELECT a.question, a.answer, j.title AS job FROM application_answers a JOIN applications ap ON ap.id = a.application_id JOIN jobs j ON j.id = ap.job_id WHERE a.candidate_id = ? AND a.company_id = ? ORDER BY a.position").bind(p.candidateId, p.companyId).all(),
    db.prepare("SELECT j.title AS job, ap.cover_letter FROM applications ap JOIN jobs j ON j.id = ap.job_id WHERE ap.candidate_id = ? AND ap.company_id = ? AND ap.cover_letter <> ''").bind(p.candidateId, p.companyId).all(),
  ]);
  await auditStmt(db, { companyId: p.companyId, action: "data_exported_by_candidate", entity: "candidate", entityId: p.candidateId }).run();
  return {
    company: p.company, exported_at: now(),
    you: { name: p.name, email: p.email, phone: p.phone, location: p.location, keep_in_cv_bank: p.bankConsent },
    applications: p.applications.map((a) => ({ job: a.job, status: STAGE_FOR_CANDIDATE[a.stage] ?? a.stage, applied: a.created_at })),
    cover_letters: letters.results, answers: answers.results, cv_lines: lines.results,
    questions_from_the_company: p.questions.map((q) => ({ question: q.question, answer: q.answer })),
    cv_file: p.cv, note: `This is the information you gave ${p.company} and the status of your applications. For a full copy, including the company's notes, send a request for a copy on your page.`,
  };
}

/** Sends fresh links for every company where this email is a candidate. Never says whether there were any. */
export async function sendLinks(db: Db, email: string, origin: string) {
  const e = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { error: "Enter your email address." };
  const rows = (await db.prepare("SELECT c.id, c.company_id, co.name FROM candidates c JOIN companies co ON co.id = c.company_id WHERE c.email = ? LIMIT 20").bind(e).all<{ id: string; company_id: string; name: string }>()).results;
  if (!rows.length) return { ok: true as const };
  const recent = await db.prepare(`SELECT COUNT(*) AS n FROM candidate_links WHERE candidate_id IN (${rows.map(() => "?").join(",")}) AND created_at > ?`).bind(...rows.map((r) => r.id), new Date(Date.now() - 3600_000).toISOString()).first<{ n: number }>();
  if ((recent?.n ?? 0) >= 3 * rows.length) return { ok: true as const };
  const stmts: Stmt[] = [], entries: { company: string; link: string }[] = [];
  for (const r of rows) { const l = await newLinkStmt(db, r.company_id, r.id); stmts.push(l.stmt); entries.push({ company: r.name, link: `${origin}/candidate/?t=${l.token}` }); }
  stmts.push(send(db, e, linksEmail(entries)));
  await db.batch(stmts);
  return { ok: true as const };
}

/* ------------------------------------------------------------------------ Company side --- */

export interface Clarification { id: string; question: string; answer: string | null; status: string; line_id: string | null; line: string | null; created_at: string; sent_at: string | null; answered_at: string | null; asker: string | null }
export async function clarifications(db: Db, s: Scope, candidateId: string): Promise<Clarification[]> {
  if (!(await canAccessCandidate(db, s, candidateId))) return [];
  return (await db.prepare(`SELECT q.id, q.question, q.answer, q.status, q.line_id, l.title AS line, q.created_at, q.sent_at, q.answered_at, COALESCE(NULLIF(u.name, ''), u.email) AS asker
      FROM clarifications q LEFT JOIN cv_lines l ON l.id = q.line_id LEFT JOIN users u ON u.id = q.asked_by WHERE q.candidate_id = ? AND q.company_id = ? AND q.status <> 'cancelled' ORDER BY q.created_at`)
    .bind(candidateId, s.companyId).all<Clarification>()).results;
}
export async function addClarification(db: Db, s: Scope, candidateId: string, question: string, lineId?: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessCandidate(db, s, candidateId))) return { error: "Candidate not found." };
  const q = question.trim();
  if (q.length < 5 || q.length > 600) return { error: "Write the question, up to 600 characters." };
  if (await db.prepare("SELECT 1 AS x FROM clarifications WHERE candidate_id = ? AND company_id = ? AND question = ? AND status IN ('draft','sent')").bind(candidateId, s.companyId, q).first()) return { error: "You have already asked this." };
  const line = lineId ? await db.prepare("SELECT id FROM cv_lines WHERE id = ? AND candidate_id = ? AND company_id = ?").bind(lineId, candidateId, s.companyId).first<{ id: string }>() : null;
  await db.prepare("INSERT INTO clarifications (id, company_id, candidate_id, line_id, question, asked_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(newId("clq"), s.companyId, candidateId, line?.id ?? null, q, s.userId, now()).run();
  return { ok: true as const };
}
export async function removeClarification(db: Db, s: Scope, candidateId: string, id: string) {
  ensure(canManageJobs(s));
  await db.prepare("UPDATE clarifications SET status = 'cancelled' WHERE id = ? AND candidate_id = ? AND company_id = ? AND status IN ('draft','sent')").bind(id, candidateId, s.companyId).run();
  return { ok: true as const };
}
/** Sends every draft question in one email with the candidate's link. */
export async function sendClarifications(db: Db, s: Scope, candidateId: string, origin: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessCandidate(db, s, candidateId))) return { error: "Candidate not found." };
  const drafts = (await db.prepare("SELECT id FROM clarifications WHERE candidate_id = ? AND company_id = ? AND status = 'draft'").bind(candidateId, s.companyId).all<{ id: string }>()).results;
  if (!drafts.length) return { error: "Add a question first." };
  const c = await db.prepare("SELECT c.name, c.email, co.name AS company FROM candidates c JOIN companies co ON co.id = c.company_id WHERE c.id = ? AND c.company_id = ?").bind(candidateId, s.companyId).first<{ name: string; email: string; company: string }>();
  const link = await newLinkStmt(db, s.companyId, candidateId);
  const t = now();
  await db.batch([
    db.prepare("UPDATE clarifications SET status = 'sent', sent_at = ? WHERE candidate_id = ? AND company_id = ? AND status = 'draft'").bind(t, candidateId, s.companyId),
    link.stmt,
    send(db, c!.email, clarificationEmail(c!.company, c!.name, drafts.length, `${origin}/candidate/?t=${link.token}`), t),
    db.prepare("UPDATE candidates SET last_activity_at = ? WHERE id = ? AND company_id = ?").bind(t, candidateId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "clarifications_sent", entity: "candidate", entityId: candidateId, detail: { count: drafts.length } }),
  ]);
  return { ok: true as const };
}

export interface DataRequest { id: string; candidate_id: string | null; candidate: string | null; kind: "delete" | "correct" | "copy"; message: string; status: string; created_at: string; due_at: string; reply: string }
export async function openRequests(db: Db, s: Scope, candidateId?: string) {
  if (!canManageJobs(s)) return [];
  return (await db.prepare(`SELECT r.id, r.candidate_id, c.name AS candidate, r.kind, r.message, r.status, r.created_at, r.due_at, r.reply FROM data_requests r LEFT JOIN candidates c ON c.id = r.candidate_id
      WHERE r.company_id = ? AND r.status = 'open'${candidateId ? " AND r.candidate_id = ?" : ""} ORDER BY r.due_at`).bind(s.companyId, ...(candidateId ? [candidateId] : [])).all<DataRequest>()).results;
}
/** Closes a request with a reply to the candidate. Deleting the candidate is a separate, admin-only step. */
export async function closeRequest(db: Db, s: Scope, id: string, status: "done" | "declined", reply: string) {
  ensure(canManagePeople(s) || canManageJobs(s));
  const r = await db.prepare("SELECT r.id, r.kind, r.candidate_id, c.name, c.email, co.name AS company FROM data_requests r JOIN companies co ON co.id = r.company_id LEFT JOIN candidates c ON c.id = r.candidate_id WHERE r.id = ? AND r.company_id = ? AND r.status = 'open'")
    .bind(id, s.companyId).first<{ id: string; kind: string; candidate_id: string | null; name: string | null; email: string | null; company: string }>();
  if (!r) return { error: "This request is already closed." };
  const text = reply.trim().slice(0, 3000);
  if (status === "declined" && text.length < 10) return { error: "Tell the candidate why, in the reply." };
  const t = now();
  const what = r.kind === "delete" ? "to delete your data" : r.kind === "copy" ? "for a copy of your data" : "to correct your data";
  await db.batch([
    db.prepare("UPDATE data_requests SET status = ?, reply = ?, handled_by = ?, handled_at = ? WHERE id = ?").bind(status, text, s.userId, t, id),
    ...(r.email ? [send(db, r.email, [`Your request to ${r.company}`, `Hello ${firstName(r.name ?? "")},\n\nWe have ${status === "done" ? "handled" : "looked at"} your request ${what}.${text ? `\n\n${text}` : ""}\n\n${r.company}\nSent through Three Eyes`], t)] : []),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "data_request_closed", entity: "candidate", entityId: r.candidate_id, detail: { request: id, status } }),
  ]);
  return { ok: true as const };
}

/** Nightly: asks people whose process ended whether they may stay in the CV bank, where the company asks. */
export async function askToKeep(db: Db, origin: string, at = now(), limit = 100) {
  const due = (await db.prepare(
    `SELECT c.id, c.company_id, c.name, c.email, co.name AS company, COALESCE(cs.retention_months, 6) AS months
     FROM candidates c JOIN companies co ON co.id = c.company_id JOIN company_settings cs ON cs.company_id = c.company_id
     WHERE cs.bank_consent_mode = 'ask' AND c.bank_consent = 'unknown' AND c.bank_asked_at IS NULL
       AND EXISTS (SELECT 1 FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id AND a.stage IN ('rejected','withdrawn') AND a.stage_changed_at < strftime('%Y-%m-%dT%H:%M:%fZ', ?, '-14 days'))
       AND NOT EXISTS (SELECT 1 FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id AND a.stage NOT IN ('rejected','withdrawn'))
     LIMIT ?`,
  ).bind(at, limit).all<{ id: string; company_id: string; name: string; email: string; company: string; months: number }>()).results;
  for (const c of due) {
    const l = await newLinkStmt(db, c.company_id, c.id);
    await db.batch([
      l.stmt,
      send(db, c.email, bankAskEmail(c.company, c.name, c.months, `${origin}/candidate/?t=${l.token}`), at),
      db.prepare("UPDATE candidates SET bank_asked_at = ? WHERE id = ?").bind(at, c.id),
      auditStmt(db, { companyId: c.company_id, action: "bank_consent_asked", entity: "candidate", entityId: c.id }),
    ]);
  }
  return due.length;
}

/** Candidates who said no, or didn't answer within 30 days of being asked, and have no open process. */
export async function noConsentDue(db: Db, at = now(), limit = 200) {
  return (await db.prepare(
    `SELECT c.id, c.company_id FROM candidates c JOIN company_settings cs ON cs.company_id = c.company_id
     WHERE cs.bank_consent_mode = 'ask'
       AND (c.bank_consent = 'no' OR (c.bank_consent = 'unknown' AND c.bank_asked_at < strftime('%Y-%m-%dT%H:%M:%fZ', ?, '-30 days')))
       AND NOT EXISTS (SELECT 1 FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id AND a.stage NOT IN ('rejected','withdrawn'))
     LIMIT ?`,
  ).bind(at, limit).all<{ id: string; company_id: string }>()).results;
}

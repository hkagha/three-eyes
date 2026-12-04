import { type Db, type Stmt, newId, now } from "../db";
import { type Scope, canManageJobs, ensure } from "../scope";
import { auditStmt } from "./audit";
import { jobFilter, candidateFilter, canAccessJob, canAccessCandidate } from "./access";
import { reindexStmts } from "./search";

export const STAGES = ["applied", "screening", "interview", "offer", "hired"] as const;
export type Stage = (typeof STAGES)[number] | "rejected" | "withdrawn";
export type LineStatus = "unchecked" | "checking" | "waiting" | "verified" | "not_verified";

export interface PipelineCard {
  application_id: string; candidate_id: string; name: string; headline: string; stage: Stage; stage_changed_at: string;
  lines_total: number; lines_verified: number; lines_open: number;
}

export async function pipeline(db: Db, s: Scope, jobId: string) {
  if (!(await canAccessJob(db, s, jobId))) return [];
  const r = await db
    .prepare(
      `SELECT a.id AS application_id, c.id AS candidate_id, c.name, c.headline, a.stage, a.stage_changed_at,
              COUNT(l.id) AS lines_total,
              SUM(CASE WHEN l.status = 'verified' THEN 1 ELSE 0 END) AS lines_verified,
              SUM(CASE WHEN l.status IN ('checking','waiting') THEN 1 ELSE 0 END) AS lines_open
       FROM applications a
       JOIN candidates c ON c.id = a.candidate_id AND c.company_id = a.company_id
       LEFT JOIN cv_lines l ON l.candidate_id = c.id AND l.company_id = a.company_id
       WHERE a.company_id = ? AND a.job_id = ?
       GROUP BY a.id, c.id, c.name, c.headline, a.stage, a.stage_changed_at
       ORDER BY a.stage_changed_at DESC`,
    )
    .bind(s.companyId, jobId)
    .all<PipelineCard>();
  return r.results.map((x) => ({ ...x, lines_verified: Number(x.lines_verified ?? 0), lines_open: Number(x.lines_open ?? 0), lines_total: Number(x.lines_total ?? 0) }));
}

export interface CandidateInput { name: string; email: string; phone?: string; headline?: string; location?: string }

/** Adds a candidate (or reuses one with the same email at this company) and applies them to a job. */
export async function addCandidateToJob(db: Db, s: Scope, jobId: string, c: CandidateInput, source = "added_by_recruiter") {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { errors: { _: "Job not found." } };
  const email = c.email.trim().toLowerCase();
  const errors: Record<string, string> = {};
  if (c.name.trim().length < 2) errors.name = "Enter the candidate's name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (Object.keys(errors).length) return { errors };
  const t = now();
  let cand = await db.prepare("SELECT id FROM candidates WHERE company_id = ? AND email = ?").bind(s.companyId, email).first<{ id: string }>();
  const stmts: Stmt[] = [];
  if (!cand) {
    cand = { id: newId("cnd") };
    stmts.push(
      db.prepare("INSERT INTO candidates (id, company_id, name, email, phone, headline, location, source, last_activity_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(cand.id, s.companyId, c.name.trim(), email, c.phone ?? null, c.headline?.trim() ?? "", c.location?.trim() ?? "", source, t, t),
    );
  } else {
    stmts.push(db.prepare("UPDATE candidates SET last_activity_at = ? WHERE id = ? AND company_id = ?").bind(t, cand.id, s.companyId));
  }
  const dup = await db.prepare("SELECT id FROM applications WHERE job_id = ? AND candidate_id = ?").bind(jobId, cand.id).first();
  if (dup) return { errors: { email: "This candidate is already on this job." } };
  const appId = newId("app");
  stmts.push(
    db.prepare("INSERT INTO applications (id, company_id, job_id, candidate_id, stage, stage_changed_at, source, created_at) VALUES (?, ?, ?, ?, 'applied', ?, ?, ?)").bind(appId, s.companyId, jobId, cand.id, t, source, t),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "candidate_added", entity: "application", entityId: appId, detail: { jobId } }),
    ...reindexStmts(db, s.companyId, cand.id),
  );
  await db.batch(stmts);
  return { id: appId, candidateId: cand.id };
}

export async function moveStage(db: Db, s: Scope, applicationId: string, stage: Stage, hiredStartDate?: string) {
  ensure(canManageJobs(s));
  if (![...STAGES, "rejected", "withdrawn"].includes(stage)) return { error: "Unknown stage." };
  if (stage === "hired" && !/^\d{4}-\d{2}-\d{2}$/.test(hiredStartDate ?? "")) return { error: "A start date is needed to mark someone as hired." };
  const app = await db.prepare("SELECT job_id FROM applications WHERE id = ? AND company_id = ?").bind(applicationId, s.companyId).first<{ job_id: string }>();
  if (!app || !(await canAccessJob(db, s, app.job_id))) return { error: "Application not found." };
  const comp = await db.prepare("SELECT status FROM companies WHERE id = ?").bind(s.companyId).first<{ status: string }>();
  if (comp?.status === "expired") return { error: "Your trial has ended. The account is read-only until a contract is signed." };
  const r = await db
    .prepare("UPDATE applications SET stage = ?, stage_changed_at = ?, hired_start_date = ? WHERE id = ? AND company_id = ?")
    .bind(stage, now(), stage === "hired" ? hiredStartDate : null, applicationId, s.companyId)
    .run();
  if (r.meta.changes !== 1) return { error: "Application not found." };
  await db.prepare("UPDATE candidates SET last_activity_at = ? WHERE company_id = ? AND id = (SELECT candidate_id FROM applications WHERE id = ?)").bind(now(), s.companyId, applicationId).run();
  await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "stage_changed", entity: "application", entityId: applicationId, detail: { stage } }).run();
  return { ok: true };
}

export interface CandidateDetail {
  candidate: { id: string; name: string; email: string; phone: string | null; headline: string; location: string; created_at: string };
  applications: { id: string; job_id: string; job_title: string; stage: Stage; created_at: string }[];
  lines: { id: string; kind: string; title: string; organisation: string; period: string; source_text: string; status: LineStatus; method: string; checked_at: string | null }[];
}

export async function getCandidate(db: Db, s: Scope, id: string): Promise<CandidateDetail | null> {
  if (!(await canAccessCandidate(db, s, id))) return null;
  const candidate = await db.prepare("SELECT id, name, email, phone, headline, location, created_at FROM candidates WHERE id = ? AND company_id = ?").bind(id, s.companyId).first<CandidateDetail["candidate"]>();
  if (!candidate) return null;
  const jf = jobFilter(s, "a.job_id");
  const [apps, lines] = await Promise.all([
    db.prepare(`SELECT a.id, a.job_id, j.title AS job_title, a.stage, a.created_at FROM applications a JOIN jobs j ON j.id = a.job_id AND j.company_id = a.company_id WHERE a.candidate_id = ? AND a.company_id = ?${jf.sql} ORDER BY a.created_at DESC`).bind(id, s.companyId, ...jf.args).all<CandidateDetail["applications"][number]>(),
    db.prepare("SELECT id, kind, title, organisation, period, source_text, status, method, checked_at FROM cv_lines WHERE candidate_id = ? AND company_id = ? ORDER BY position").bind(id, s.companyId).all<CandidateDetail["lines"][number]>(),
  ]);
  await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "candidate_viewed", entity: "candidate", entityId: id }).run();
  return { candidate, applications: apps.results, lines: lines.results };
}

export interface LineInput { kind: string; title: string; organisation?: string; period?: string; sourceText?: string }
export async function addLines(db: Db, s: Scope, candidateId: string, lines: LineInput[]) {
  ensure(canManageJobs(s));
  if (!(await canAccessCandidate(db, s, candidateId))) return { error: "Candidate not found." };
  const t = now();
  const start = await db.prepare("SELECT COALESCE(MAX(position), -1) + 1 AS p FROM cv_lines WHERE candidate_id = ? AND company_id = ?").bind(candidateId, s.companyId).first<{ p: number }>();
  let p = start?.p ?? 0;
  await db.batch(
    lines.map((l) =>
      db.prepare("INSERT INTO cv_lines (id, company_id, candidate_id, kind, title, organisation, period, source_text, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(newId("ln"), s.companyId, candidateId, l.kind, l.title, l.organisation ?? "", l.period ?? "", l.sourceText ?? "", p++, t),
    ).concat(reindexStmts(db, s.companyId, candidateId)),
  );
  return { ok: true };
}

export async function companyTotals(db: Db, s: Scope) {
  const f = jobFilter(s, "job_id");
  const r = await db
    .prepare(
      `SELECT COUNT(*) AS apps, SUM(CASE WHEN stage = 'interview' THEN 1 ELSE 0 END) AS interviews, SUM(CASE WHEN stage = 'hired' THEN 1 ELSE 0 END) AS hires
       FROM applications WHERE company_id = ? AND stage NOT IN ('rejected','withdrawn')${f.sql}`,
    )
    .bind(s.companyId, ...f.args)
    .first<{ apps: number; interviews: number | null; hires: number | null }>();
  return { apps: Number(r?.apps ?? 0), interviews: Number(r?.interviews ?? 0), hires: Number(r?.hires ?? 0) };
}

export async function listCandidates(db: Db, s: Scope) {
  const f = candidateFilter(s);
  const r = await db
    .prepare(
      `SELECT c.id, c.name, c.email, c.headline, c.created_at,
              (SELECT COUNT(*) FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id) AS app_count,
              (SELECT COUNT(*) FROM cv_lines l WHERE l.candidate_id = c.id AND l.company_id = c.company_id) AS lines_total,
              (SELECT COUNT(*) FROM cv_lines l WHERE l.candidate_id = c.id AND l.company_id = c.company_id AND l.status = 'verified') AS lines_verified
       FROM candidates c WHERE c.company_id = ?${f.sql} ORDER BY c.created_at DESC LIMIT 500`,
    )
    .bind(s.companyId, ...f.args)
    .all<{ id: string; name: string; email: string; headline: string; created_at: string; app_count: number; lines_total: number; lines_verified: number }>();
  return r.results;
}

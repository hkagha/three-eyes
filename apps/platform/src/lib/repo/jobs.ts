import { type Db, newId, now } from "../db";
import { type Scope, canManageJobs, ensure } from "../scope";
import { auditStmt } from "./audit";
import { jobFilter, canAccessJob } from "./access";

export type JobStatus = "draft" | "published" | "closed";
export interface Job {
  id: string; company_id: string; title: string; location: string; employment_type: string; work_mode: string;
  description: string; salary_min: number | null; salary_max: number | null; salary_currency: string | null; salary_period: string | null;
  closes_on: string | null; status: JobStatus; published_at: string | null; created_at: string; updated_at: string;
}
export interface JobInput {
  title: string; location: string; employmentType: string; workMode: string; description: string;
  salaryMin?: number | null; salaryMax?: number | null; salaryCurrency?: string | null; salaryPeriod?: string | null; closesOn?: string | null;
}
export const EMPLOYMENT_TYPES = ["full_time", "part_time", "temporary", "internship"] as const;
export const WORK_MODES = ["on_site", "hybrid", "remote"] as const;

export function validateJob(j: JobInput) {
  const e: Record<string, string> = {};
  if (j.title.trim().length < 2 || j.title.length > 120) e.title = "Enter a job title of up to 120 characters.";
  if (!EMPLOYMENT_TYPES.includes(j.employmentType as never)) e.employmentType = "Choose the type of employment.";
  if (!WORK_MODES.includes(j.workMode as never)) e.workMode = "Choose where the work happens.";
  if (j.salaryMin != null && j.salaryMax != null && j.salaryMin > j.salaryMax) e.salaryMax = "The highest salary must be at least the lowest.";
  if ((j.salaryMin != null || j.salaryMax != null) && !j.salaryCurrency) e.salaryCurrency = "Choose a currency for the salary.";
  if (j.closesOn && !/^\d{4}-\d{2}-\d{2}$/.test(j.closesOn)) e.closesOn = "Enter the closing date as YYYY-MM-DD.";
  return e;
}

async function assertWritable(db: Db, s: Scope) {
  const c = await db.prepare("SELECT status FROM companies WHERE id = ?").bind(s.companyId).first<{ status: string }>();
  ensure(c?.status !== "expired", "Your trial has ended. The account is read-only until a contract is signed.");
}

export async function listJobs(db: Db, s: Scope) {
  const f = jobFilter(s);
  const r = await db
    .prepare(
      `SELECT j.*, (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id AND a.company_id = j.company_id AND a.stage NOT IN ('rejected','withdrawn')) AS active_count
       FROM jobs j WHERE j.company_id = ?${f.sql} ORDER BY CASE j.status WHEN 'published' THEN 0 WHEN 'draft' THEN 1 ELSE 2 END, j.updated_at DESC`,
    )
    .bind(s.companyId, ...f.args)
    .all<Job & { active_count: number }>();
  return r.results;
}

export async function getJob(db: Db, s: Scope, id: string) {
  const f = jobFilter(s);
  return db.prepare(`SELECT * FROM jobs j WHERE j.id = ? AND j.company_id = ?${f.sql}`).bind(id, s.companyId, ...f.args).first<Job>();
}

export async function createJob(db: Db, s: Scope, j: JobInput) {
  ensure(canManageJobs(s));
  await assertWritable(db, s);
  const errors = validateJob(j);
  if (Object.keys(errors).length) return { errors };
  const id = newId("job");
  const t = now();
  await db.batch([
    db.prepare(
      `INSERT INTO jobs (id, company_id, title, location, employment_type, work_mode, description, salary_min, salary_max, salary_currency, salary_period, closes_on, status, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?)`,
    ).bind(id, s.companyId, j.title.trim(), j.location.trim(), j.employmentType, j.workMode, j.description, j.salaryMin ?? null, j.salaryMax ?? null, j.salaryCurrency ?? null, j.salaryPeriod ?? null, j.closesOn || null, s.userId, t, t),
    db.prepare("INSERT INTO job_members (job_id, company_id, user_id, added_by, created_at) VALUES (?, ?, ?, ?, ?)").bind(id, s.companyId, s.userId, s.userId, t),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "job_created", entity: "job", entityId: id }),
  ]);
  return { id };
}

export async function updateJob(db: Db, s: Scope, id: string, j: JobInput) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, id))) return { errors: { _: "Job not found." } };
  await assertWritable(db, s);
  const errors = validateJob(j);
  if (Object.keys(errors).length) return { errors };
  const r = await db
    .prepare(
      `UPDATE jobs SET title = ?, location = ?, employment_type = ?, work_mode = ?, description = ?, salary_min = ?, salary_max = ?, salary_currency = ?, salary_period = ?, closes_on = ?, updated_at = ?
       WHERE id = ? AND company_id = ?`,
    )
    .bind(j.title.trim(), j.location.trim(), j.employmentType, j.workMode, j.description, j.salaryMin ?? null, j.salaryMax ?? null, j.salaryCurrency ?? null, j.salaryPeriod ?? null, j.closesOn || null, now(), id, s.companyId)
    .run();
  if (r.meta.changes !== 1) return { errors: { _: "Job not found." } };
  await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "job_updated", entity: "job", entityId: id }).run();
  return { id };
}

export async function setJobStatus(db: Db, s: Scope, id: string, status: JobStatus) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, id))) return false;
  await assertWritable(db, s);
  const t = now();
  const r = await db
    .prepare("UPDATE jobs SET status = ?, published_at = CASE WHEN ? = 'published' THEN COALESCE(published_at, ?) ELSE published_at END, updated_at = ? WHERE id = ? AND company_id = ?")
    .bind(status, status, t, t, id, s.companyId)
    .run();
  if (r.meta.changes === 1) await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: `job_${status}`, entity: "job", entityId: id }).run();
  return r.meta.changes === 1;
}

/**
 * Job-level access. Admin and HR see every job in their company; recruiters and hiring
 * managers see only the jobs they are on, and only the candidates who applied to those jobs.
 */
import type { Db } from "../db";
import { type Scope, seesAllJobs, Forbidden } from "../scope";

export function jobFilter(s: Scope, col = "j.id") {
  return seesAllJobs(s)
    ? { sql: "", args: [] as unknown[] }
    : { sql: ` AND ${col} IN (SELECT jm.job_id FROM job_members jm WHERE jm.user_id = ? AND jm.company_id = ?)`, args: [s.userId, s.companyId] as unknown[] };
}
/**
 * Recruiters also see the whole CV bank unless the company turned that off (headhunting
 * works from the bank). Hiring managers only ever see candidates on their own jobs.
 */
export function candidateFilter(s: Scope, col = "c.id") {
  if (seesAllJobs(s)) return { sql: "", args: [] as unknown[] };
  const ownJobs = `${col} IN (SELECT ax.candidate_id FROM applications ax JOIN job_members jm ON jm.job_id = ax.job_id WHERE jm.user_id = ? AND ax.company_id = ?)`;
  if (s.role === "recruiter")
    return {
      sql: ` AND (${ownJobs} OR COALESCE((SELECT cs.recruiters_see_bank FROM company_settings cs WHERE cs.company_id = ?), 1) = 1)`,
      args: [s.userId, s.companyId, s.companyId] as unknown[],
    };
  return { sql: ` AND ${ownJobs}`, args: [s.userId, s.companyId] as unknown[] };
}
export async function canAccessJob(db: Db, s: Scope, jobId: string) {
  const f = jobFilter(s, "j.id");
  return !!(await db.prepare(`SELECT 1 AS ok FROM jobs j WHERE j.id = ? AND j.company_id = ?${f.sql}`).bind(jobId, s.companyId, ...f.args).first());
}
export async function canAccessCandidate(db: Db, s: Scope, candidateId: string) {
  const f = candidateFilter(s, "c.id");
  return !!(await db.prepare(`SELECT 1 AS ok FROM candidates c WHERE c.id = ? AND c.company_id = ?${f.sql}`).bind(candidateId, s.companyId, ...f.args).first());
}
export async function ensureJob(db: Db, s: Scope, jobId: string) {
  if (!(await canAccessJob(db, s, jobId))) throw new Forbidden("Job not found.");
}

/**
 * Who is acting, and for which company. Every company-owned query takes a Scope and
 * filters on scope.companyId, so one company can never read another company's rows.
 */
export type Role = "admin" | "hr" | "recruiter" | "hiring_manager";
export interface Scope {
  userId: string;
  companyId: string;
  role: Role;
}
export class Forbidden extends Error {
  constructor(msg = "Not allowed") { super(msg); this.name = "Forbidden"; }
}
/** Can create jobs and work candidates (on the jobs they can see). */
export const canManageJobs = (s: Scope) => s.role === "admin" || s.role === "hr" || s.role === "recruiter";
/** Sees every job in the company. Recruiters and hiring managers see only jobs they are on. */
export const seesAllJobs = (s: Scope) => s.role === "admin" || s.role === "hr";
export const canManagePeople = (s: Scope) => s.role === "admin";
export const ROLE_LABEL: Record<Role, string> = { admin: "Admin", hr: "HR", recruiter: "Recruiter", hiring_manager: "Hiring manager" };
export function ensure(cond: boolean, msg?: string): asserts cond {
  if (!cond) throw new Forbidden(msg);
}

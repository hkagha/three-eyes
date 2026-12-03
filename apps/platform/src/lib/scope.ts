/**
 * Who is acting, and for which company. Every company-owned query takes a Scope and
 * filters on scope.companyId, so one company can never read another company's rows.
 */
export type Role = "admin" | "hr" | "hiring_manager";
export interface Scope {
  userId: string;
  companyId: string;
  role: Role;
}
export class Forbidden extends Error {
  constructor(msg = "Not allowed") { super(msg); this.name = "Forbidden"; }
}
export const canManageJobs = (s: Scope) => s.role === "admin" || s.role === "hr";
export function ensure(cond: boolean, msg?: string): asserts cond {
  if (!cond) throw new Forbidden(msg);
}

import type { SessionInfo } from "./repo/auth";
import type { Scope } from "./scope";
export function scopeOf(s: SessionInfo | null): Scope | null {
  if (!s || !s.companyId || !s.role) return null;
  return { userId: s.userId, companyId: s.companyId, role: s.role };
}
export function formNumber(v: FormDataEntryValue | null) {
  const t = String(v ?? "").replace(/[\s,]/g, "");
  return t === "" ? null : Number.isFinite(Number(t)) ? Math.round(Number(t)) : NaN;
}
export const str = (v: FormDataEntryValue | null) => String(v ?? "");
import type { StaffScope } from "./repo/seal";
export function staffOf(s: SessionInfo | null): StaffScope | null {
  return s?.staffRole ? { userId: s.userId, role: s.staffRole } : null;
}

/** The places one person can work: their company workspaces and, for Three Eyes staff, the desk. */
import { type Db, newId, now } from "../db";
import { sha256 } from "../crypto";
import { auditStmt } from "./audit";
import { Forbidden } from "../scope";

export interface Area { kind: "company" | "internal" | "desk"; companyId: string | null; name: string; role: string; href: string }

export async function listAreas(db: Db, userId: string): Promise<Area[]> {
  const [m, st] = await Promise.all([
    db.prepare("SELECT c.id, c.name, c.kind, m.role FROM memberships m JOIN companies c ON c.id = m.company_id WHERE m.user_id = ? ORDER BY c.kind DESC, c.name").bind(userId)
      .all<{ id: string; name: string; kind: "customer" | "internal"; role: string }>(),
    db.prepare("SELECT role FROM staff WHERE user_id = ?").bind(userId).first<{ role: string }>(),
  ]);
  const areas: Area[] = [];
  if (st) areas.push({ kind: "desk", companyId: null, name: "Verification desk", role: st.role === "super_admin" ? "Super admin" : "Verifier", href: "/staff/" });
  for (const r of m.results) {
    areas.push({ kind: r.kind === "internal" ? "internal" : "company", companyId: r.id, name: r.name, role: { admin: "Admin", hr: "HR", hiring_manager: "Hiring manager" }[r.role] ?? r.role, href: "/app/" });
  }
  return areas;
}

/** Points the session at another company the person belongs to. */
export async function switchCompany(db: Db, sessionId: string, userId: string, companyId: string) {
  const ok = await db.prepare("SELECT 1 AS ok FROM memberships WHERE user_id = ? AND company_id = ?").bind(userId, companyId).first();
  if (!ok) throw new Forbidden("You are not a member of that workspace.");
  await db.batch([
    db.prepare("UPDATE sessions SET company_id = ? WHERE id_hash = ? AND user_id = ?").bind(companyId, await sha256(sessionId), userId),
    auditStmt(db, { actor: userId, companyId, action: "workspace_switched", entity: "company", entityId: companyId }),
  ]);
}

/** Creates Three Eyes' own recruitment workspace, once. Super admins only. */
export async function createInternalWorkspace(db: Db, userId: string, name = "Three Eyes Recruitment") {
  const st = await db.prepare("SELECT role FROM staff WHERE user_id = ?").bind(userId).first<{ role: string }>();
  if (st?.role !== "super_admin") throw new Forbidden("Only a super admin can set this up.");
  const existing = await db.prepare("SELECT id FROM companies WHERE kind = 'internal'").first<{ id: string }>();
  if (existing) return { id: existing.id, created: false };
  const id = newId("cmp");
  const t = now();
  await db.batch([
    db.prepare("INSERT INTO companies (id, name, org_number, country, status, trial_ends_at, created_at, kind) VALUES (?, ?, 'three-eyes', 'SE', 'active', '9999-12-31T00:00:00.000Z', ?, 'internal')").bind(id, name, t),
    db.prepare("INSERT INTO memberships (user_id, company_id, role, created_at) VALUES (?, ?, 'admin', ?)").bind(userId, id, t),
    auditStmt(db, { actor: userId, companyId: id, action: "internal_workspace_created", entity: "company", entityId: id }),
  ]);
  return { id, created: true };
}

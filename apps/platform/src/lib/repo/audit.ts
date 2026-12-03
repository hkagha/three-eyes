import { type Db, newId, now } from "../db";
export function auditStmt(db: Db, e: { actor?: string | null; companyId?: string | null; action: string; entity: string; entityId?: string | null; detail?: Record<string, unknown> }) {
  return db
    .prepare("INSERT INTO audit_log (id, at, actor_user_id, company_id, action, entity, entity_id, detail) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(newId("aud"), now(), e.actor ?? null, e.companyId ?? null, e.action, e.entity, e.entityId ?? null, JSON.stringify(e.detail ?? {}));
}
export async function listAudit(db: Db, companyId: string, limit = 50) {
  const r = await db.prepare("SELECT * FROM audit_log WHERE company_id = ? ORDER BY at DESC LIMIT ?").bind(companyId, limit).all();
  return r.results;
}

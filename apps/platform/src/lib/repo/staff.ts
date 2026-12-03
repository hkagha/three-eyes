/** Three Eyes staff: verifiers and super admins. Managed by super admins only. */
import { type Db, newId, now } from "../db";
import { randomToken, sha256 } from "../crypto";
import { Forbidden } from "../scope";
import { auditStmt } from "./audit";
import { isEmail, normaliseEmail } from "./auth";
import { INVITE_DAYS } from "./people";
import type { StaffScope } from "./seal";

const ensureSuper = (st: StaffScope) => { if (st.role !== "super_admin") throw new Forbidden("Only a super admin can manage staff."); };

export async function listStaff(db: Db, st: StaffScope) {
  ensureSuper(st);
  const [people, invites] = await Promise.all([
    db.prepare(`SELECT u.id, u.name, u.email, s.role, s.case_scope, u.last_login_at,
                  (SELECT COUNT(*) FROM seal_orders o WHERE o.assigned_to = u.id AND o.status NOT IN ('issued','revoked')) AS open_cases
                FROM staff s JOIN users u ON u.id = s.user_id ORDER BY s.role DESC, u.name`).all<{ id: string; name: string | null; email: string; role: string; case_scope: string; last_login_at: string | null; open_cases: number }>(),
    db.prepare("SELECT id, email, staff_role, created_at FROM invitations WHERE staff_role IS NOT NULL AND accepted_at IS NULL AND revoked_at IS NULL AND expires_at > ? ORDER BY created_at DESC").bind(now()).all<{ id: string; email: string; staff_role: string; created_at: string }>(),
  ]);
  return { people: people.results, invites: invites.results };
}

export async function inviteStaff(db: Db, st: StaffScope, emailRaw: string, role: string, baseUrl: string, inviterName: string) {
  ensureSuper(st);
  const email = normaliseEmail(emailRaw);
  const errors: Record<string, string> = {};
  if (!isEmail(email)) errors.email = "Enter a valid email address.";
  if (!["verifier", "super_admin"].includes(role)) errors.role = "Choose a role.";
  if (Object.keys(errors).length) return { errors };
  const already = await db.prepare("SELECT 1 AS x FROM staff s JOIN users u ON u.id = s.user_id WHERE u.email = ?").bind(email).first();
  if (already) return { errors: { email: "This person is already on the staff." } };
  const token = randomToken();
  const id = newId("inv");
  const t = now();
  const url = `${baseUrl}/invite/?token=${encodeURIComponent(token)}`;
  const what = role === "super_admin" ? "a super admin" : "a CV checker on the verification desk";
  await db.batch([
    db.prepare("INSERT INTO invitations (id, token_hash, email, staff_role, invited_by, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(id, await sha256(token), email, role, st.userId, t, new Date(Date.now() + INVITE_DAYS * 86_400_000).toISOString()),
    db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), email, `${inviterName} invited you to Three Eyes`,
      `${inviterName} has invited you to Three Eyes as ${what}.\n\nAccept the invitation here. The link works for ${INVITE_DAYS} days.\n\n${url}\n\nIf you weren't expecting this, you can ignore the email.`, t),
    auditStmt(db, { actor: st.userId, action: "staff_invited", entity: "invitation", entityId: id, detail: { role } }),
  ]);
  return { id, url };
}

export async function updateStaff(db: Db, st: StaffScope, userId: string, change: { role?: string; caseScope?: string }) {
  ensureSuper(st);
  if (userId === st.userId && change.role && change.role !== "super_admin") return { error: "You can't remove your own super admin role." };
  if (change.role && !["verifier", "super_admin"].includes(change.role)) return { error: "Choose a role." };
  if (change.caseScope && !["all", "assigned"].includes(change.caseScope)) return { error: "Choose which cases they see." };
  await db.batch([
    db.prepare("UPDATE staff SET role = COALESCE(?, role), case_scope = COALESCE(?, case_scope) WHERE user_id = ?").bind(change.role ?? null, change.caseScope ?? null, userId),
    auditStmt(db, { actor: st.userId, action: "staff_updated", entity: "user", entityId: userId, detail: change }),
  ]);
  return { ok: true };
}

export async function removeStaff(db: Db, st: StaffScope, userId: string) {
  ensureSuper(st);
  if (userId === st.userId) return { error: "You can't remove yourself." };
  await db.batch([
    db.prepare("UPDATE seal_orders SET assigned_to = NULL WHERE assigned_to = ? AND status NOT IN ('issued','revoked')").bind(userId),
    db.prepare("DELETE FROM staff WHERE user_id = ?").bind(userId),
    auditStmt(db, { actor: st.userId, action: "staff_removed", entity: "user", entityId: userId }),
  ]);
  return { ok: true };
}

export async function revokeStaffInvite(db: Db, st: StaffScope, id: string) {
  ensureSuper(st);
  await db.prepare("UPDATE invitations SET revoked_at = ? WHERE id = ? AND staff_role IS NOT NULL AND accepted_at IS NULL").bind(now(), id).run();
}

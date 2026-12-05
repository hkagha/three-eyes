/** People in a workspace: members, invitations by email, and job teams. */
import { type Db, newId, now } from "../db";
import { randomToken, sha256 } from "../crypto";
import { type Scope, type Role, canManagePeople, canManageJobs, ensure, Forbidden, ROLE_LABEL } from "../scope";
import { auditStmt } from "./audit";
import { isEmail, normaliseEmail } from "./auth";
import { canAccessJob } from "./access";

export const INVITE_DAYS = 7;
export const ROLES: Role[] = ["admin", "hr", "recruiter", "hiring_manager"];
const JOB_SCOPED: Role[] = ["recruiter", "hiring_manager"];

export async function listMembers(db: Db, s: Scope) {
  const r = await db.prepare(
    `SELECT u.id, u.name, u.email, m.role, m.created_at, u.last_login_at,
            (SELECT COUNT(*) FROM job_members jm WHERE jm.user_id = u.id AND jm.company_id = m.company_id) AS job_count
     FROM memberships m JOIN users u ON u.id = m.user_id WHERE m.company_id = ? ORDER BY CASE m.role WHEN 'admin' THEN 0 WHEN 'hr' THEN 1 WHEN 'recruiter' THEN 2 ELSE 3 END, u.name, u.email`,
  ).bind(s.companyId).all<{ id: string; name: string | null; email: string; role: Role; created_at: string; last_login_at: string | null; job_count: number }>();
  return r.results;
}

export async function listInvites(db: Db, s: Scope) {
  const r = await db.prepare(
    `SELECT i.id, i.email, i.role, i.created_at, i.expires_at, j.title AS job_title FROM invitations i LEFT JOIN jobs j ON j.id = i.job_id
     WHERE i.company_id = ? AND i.accepted_at IS NULL AND i.revoked_at IS NULL AND i.expires_at > ? ORDER BY i.created_at DESC`,
  ).bind(s.companyId, now()).all<{ id: string; email: string; role: Role; created_at: string; expires_at: string; job_title: string | null }>();
  return r.results;
}

function inviteEmail(db: Db, to: string, subject: string, body: string) {
  return db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, subject, body, now());
}

export interface InviteInput { email: string; role: string; jobId?: string | null }

/** Invites someone to the company. Recruiters and hiring managers are invited to one job. */
export async function inviteMember(db: Db, s: Scope, i: InviteInput, baseUrl: string, inviterName: string, companyName: string) {
  const errors: Record<string, string> = {};
  const email = normaliseEmail(i.email);
  const role = i.role as Role;
  const isAdmin = canManagePeople(s);
  // Admins invite anyone. HR and recruiters may bring a hiring manager into a job they can see.
  if (!isAdmin && !(canManageJobs(s) && role === "hiring_manager")) throw new Forbidden("Only an admin can invite people.");
  if (!isEmail(email)) errors.email = "Enter a valid email address.";
  if (!ROLES.includes(role)) errors.role = "Choose a role.";
  if (JOB_SCOPED.includes(role)) {
    if (!i.jobId) errors.jobId = "Choose the job this person will work on.";
    else if (!(await canAccessJob(db, s, i.jobId))) errors.jobId = "Job not found.";
  }
  if (Object.keys(errors).length) return { errors };
  const existing = await db.prepare("SELECT m.role, u.id FROM memberships m JOIN users u ON u.id = m.user_id WHERE u.email = ? AND m.company_id = ?").bind(email, s.companyId).first<{ role: Role; id: string }>();
  if (existing) {
    // Already a member: just add them to the job, no email needed.
    if (i.jobId && JOB_SCOPED.includes(existing.role)) { await addToJob(db, s, i.jobId, existing.id); return { added: true }; }
    return { errors: { email: "This person is already a member." } };
  }
  const token = randomToken();
  const id = newId("inv");
  const t = now();
  const url = `${baseUrl}/invite/?token=${encodeURIComponent(token)}`;
  // "HR" stays in capitals; the other roles read as ordinary words ("as hiring manager on one job").
  const label = role === "hr" ? ROLE_LABEL[role] : ROLE_LABEL[role].toLowerCase();
  const what = JOB_SCOPED.includes(role) ? `${label} on one job` : label;
  await db.batch([
    db.prepare("INSERT INTO invitations (id, token_hash, email, company_id, role, job_id, invited_by, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, await sha256(token), email, s.companyId, role, JOB_SCOPED.includes(role) ? i.jobId : null, s.userId, t, new Date(Date.now() + INVITE_DAYS * 86_400_000).toISOString()),
    inviteEmail(db, email, `${inviterName} invited you to ${companyName} on Three Eyes`,
      `${inviterName} has invited you to join ${companyName} on Three Eyes as ${what}.\n\nAccept the invitation here. The link works for ${INVITE_DAYS} days.\n\n${url}\n\nIf you weren't expecting this, you can ignore the email.`),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "member_invited", entity: "invitation", entityId: id, detail: { role, jobId: i.jobId ?? null } }),
  ]);
  return { id, url };
}

export async function revokeInvite(db: Db, s: Scope, id: string) {
  ensure(canManagePeople(s));
  await db.batch([
    db.prepare("UPDATE invitations SET revoked_at = ? WHERE id = ? AND company_id = ? AND accepted_at IS NULL").bind(now(), id, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "invitation_revoked", entity: "invitation", entityId: id }),
  ]);
}

export async function changeRole(db: Db, s: Scope, userId: string, role: string) {
  ensure(canManagePeople(s));
  if (!ROLES.includes(role as Role)) return { error: "Choose a role." };
  if (userId === s.userId && role !== "admin") return { error: "You can't remove your own admin role. Ask another admin." };
  await db.batch([
    db.prepare("UPDATE memberships SET role = ? WHERE user_id = ? AND company_id = ?").bind(role, userId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "member_role_changed", entity: "user", entityId: userId, detail: { role } }),
  ]);
  return { ok: true };
}

export async function removeMember(db: Db, s: Scope, userId: string) {
  ensure(canManagePeople(s));
  if (userId === s.userId) return { error: "You can't remove yourself." };
  await db.batch([
    db.prepare("DELETE FROM job_members WHERE user_id = ? AND company_id = ?").bind(userId, s.companyId),
    db.prepare("DELETE FROM memberships WHERE user_id = ? AND company_id = ?").bind(userId, s.companyId),
    db.prepare("UPDATE sessions SET company_id = NULL WHERE user_id = ? AND company_id = ?").bind(userId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "member_removed", entity: "user", entityId: userId }),
  ]);
  return { ok: true };
}

// ---------- Job teams ----------

export async function jobTeam(db: Db, s: Scope, jobId: string) {
  if (!(await canAccessJob(db, s, jobId))) return [];
  const r = await db.prepare("SELECT u.id, u.name, u.email, m.role FROM job_members jm JOIN users u ON u.id = jm.user_id JOIN memberships m ON m.user_id = jm.user_id AND m.company_id = jm.company_id WHERE jm.job_id = ? AND jm.company_id = ? ORDER BY u.name")
    .bind(jobId, s.companyId).all<{ id: string; name: string | null; email: string; role: Role }>();
  return r.results;
}

export async function addToJob(db: Db, s: Scope, jobId: string, userId: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) throw new Forbidden("Job not found.");
  const m = await db.prepare("SELECT role FROM memberships WHERE user_id = ? AND company_id = ?").bind(userId, s.companyId).first();
  if (!m) throw new Forbidden("That person isn't a member of this workspace.");
  await db.batch([
    db.prepare("INSERT INTO job_members (job_id, company_id, user_id, added_by, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (job_id, user_id) DO NOTHING").bind(jobId, s.companyId, userId, s.userId, now()),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "job_member_added", entity: "job", entityId: jobId, detail: { userId } }),
  ]);
}

export async function removeFromJob(db: Db, s: Scope, jobId: string, userId: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) throw new Forbidden("Job not found.");
  await db.batch([
    db.prepare("DELETE FROM job_members WHERE job_id = ? AND user_id = ? AND company_id = ?").bind(jobId, userId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "job_member_removed", entity: "job", entityId: jobId, detail: { userId } }),
  ]);
}

// ---------- Accepting ----------

export async function readInvite(db: Db, token: string) {
  return db.prepare(
    `SELECT i.id, i.email, i.company_id, i.role, i.job_id, i.staff_role, i.expires_at, i.accepted_at, i.revoked_at, c.name AS company_name, j.title AS job_title, u.name AS inviter
     FROM invitations i LEFT JOIN companies c ON c.id = i.company_id LEFT JOIN jobs j ON j.id = i.job_id LEFT JOIN users u ON u.id = i.invited_by WHERE i.token_hash = ?`,
  ).bind(await sha256(token)).first<{ id: string; email: string; company_id: string | null; role: Role | null; job_id: string | null; staff_role: string | null; expires_at: string; accepted_at: string | null; revoked_at: string | null; company_name: string | null; job_title: string | null; inviter: string | null }>();
}

/** Accepts an invitation for the signed-in person. The email must match the invited address. */
export async function acceptInvite(db: Db, token: string, userId: string, email: string) {
  const i = await readInvite(db, token);
  if (!i || i.accepted_at || i.revoked_at || i.expires_at < now()) return { error: "invalid" as const };
  if (normaliseEmail(email) !== i.email) return { error: "wrong_email" as const, invited: i.email };
  const t = now();
  const stmts = [db.prepare("UPDATE invitations SET accepted_at = ? WHERE id = ? AND accepted_at IS NULL").bind(t, i.id)];
  if (i.company_id) {
    stmts.push(db.prepare("INSERT INTO memberships (user_id, company_id, role, created_at) VALUES (?, ?, ?, ?) ON CONFLICT (user_id, company_id) DO NOTHING").bind(userId, i.company_id, i.role, t));
    if (i.job_id) stmts.push(db.prepare("INSERT INTO job_members (job_id, company_id, user_id, added_by, created_at) SELECT ?, ?, ?, invited_by, ? FROM invitations WHERE id = ? ON CONFLICT (job_id, user_id) DO NOTHING").bind(i.job_id, i.company_id, userId, t, i.id));
  }
  if (i.staff_role) stmts.push(db.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET role = excluded.role").bind(userId, i.staff_role, t));
  stmts.push(auditStmt(db, { actor: userId, companyId: i.company_id, action: "invitation_accepted", entity: "invitation", entityId: i.id }));
  await db.batch(stmts);
  return { ok: true as const, companyId: i.company_id, staff: !!i.staff_role, jobId: i.job_id };
}

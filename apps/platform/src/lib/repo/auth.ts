import { type Db, newId, now } from "../db";
import { randomToken, sha256 } from "../crypto";
import { auditStmt } from "./audit";

export const LINK_MINUTES = 15;
export const SESSION_DAYS = 30;
export const normaliseEmail = (e: string) => e.trim().toLowerCase();
/** A path on this site to go to after sign-in. Rejects "//host" and "/\\host", which browsers treat as another site. */
export const safeNextPath = (next: string) => (/^\/(?![\/\\])/.test(next) && !/[\\\s]/.test(next) ? next : "");
/** At most this many sign-in emails to one address in LINK_MINUTES, so the form can't be used to flood an inbox. */
export const LINKS_PER_WINDOW = 5;
export const isEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;

/** Creates a single-use sign-in link token and queues the email. Returns the raw token. */
export async function requestLoginLink(db: Db, emailRaw: string, baseUrl: string, next = "") {
  const email = normaliseEmail(emailRaw);
  if (!isEmail(email)) throw new Error("invalid_email");
  const token = randomToken();
  const t = now();
  const expires = new Date(Date.now() + LINK_MINUTES * 60_000).toISOString();
  const safeNext = safeNextPath(next);
  const since = new Date(Date.now() - LINK_MINUTES * 60_000).toISOString();
  const recent = await db.prepare("SELECT COUNT(*) AS n FROM login_tokens WHERE email = ? AND created_at > ?").bind(email, since).first<{ n: number }>();
  // Over the limit: say nothing different on screen (so the form doesn't reveal anything), just don't send.
  if ((recent?.n ?? 0) >= LINKS_PER_WINDOW) return { token: "", url: "", limited: true as const };
  const url = `${baseUrl}/login/verify/?token=${encodeURIComponent(token)}${safeNext ? `&next=${encodeURIComponent(safeNext)}` : ""}`;
  await db.batch([
    db.prepare("INSERT INTO login_tokens (token_hash, email, expires_at, created_at) VALUES (?, ?, ?, ?)").bind(await sha256(token), email, expires, t),
    db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(
      newId("eml"),
      email,
      "Your sign-in link for Three Eyes",
      `Use this link to sign in to Three Eyes. It works once and expires in ${LINK_MINUTES} minutes.\n\n${url}\n\nIf you did not ask for it, you can ignore this email.`,
      t,
    ),
  ]);
  return { token, url, limited: false as const };
}

/** Consumes a token. Creates the user on first sign-in. Returns a raw session id. */
export async function verifyLoginLink(db: Db, token: string) {
  const hash = await sha256(token);
  const row = await db.prepare("SELECT email, expires_at, used_at FROM login_tokens WHERE token_hash = ?").bind(hash).first<{ email: string; expires_at: string; used_at: string | null }>();
  if (!row || row.used_at || row.expires_at < now()) return null;
  const used = await db.prepare("UPDATE login_tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL").bind(now(), hash).run();
  if (used.meta.changes !== 1) return null;
  let user = await db.prepare("SELECT id FROM users WHERE email = ?").bind(row.email).first<{ id: string }>();
  const t = now();
  if (!user) {
    user = { id: newId("usr") };
    await db.prepare("INSERT INTO users (id, email, created_at) VALUES (?, ?, ?)").bind(user.id, row.email, t).run();
  }
  const companies = await db.prepare("SELECT company_id FROM memberships WHERE user_id = ? ORDER BY created_at LIMIT 1").bind(user.id).first<{ company_id: string }>();
  const sessionId = await createSession(db, user.id, companies?.company_id ?? null);
  await db.batch([
    db.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").bind(t, user.id),
    auditStmt(db, { actor: user.id, companyId: companies?.company_id, action: "signed_in", entity: "user", entityId: user.id }),
  ]);
  return { sessionId, userId: user.id };
}

export async function createSession(db: Db, userId: string, companyId: string | null) {
  const id = randomToken();
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000).toISOString();
  await db.prepare("INSERT INTO sessions (id_hash, user_id, company_id, created_at, expires_at) VALUES (?, ?, ?, ?, ?)").bind(await sha256(id), userId, companyId, now(), expires).run();
  return id;
}

export interface SessionInfo {
  userId: string;
  email: string;
  name: string | null;
  companyId: string | null;
  companyName: string | null;
  companyStatus: string | null;
  companyKind: "customer" | "internal" | null;
  trialEndsAt: string | null;
  role: "admin" | "hr" | "recruiter" | "hiring_manager" | null;
  staffRole: "verifier" | "super_admin" | null;
}

export async function readSession(db: Db, sessionId: string): Promise<SessionInfo | null> {
  const row = await db
    .prepare(
      `SELECT s.user_id, s.company_id, s.expires_at, u.email, u.name, c.name AS company_name, c.status AS company_status, c.kind AS company_kind, c.trial_ends_at,
              m.role, st.role AS staff_role
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN memberships m ON m.user_id = s.user_id AND m.company_id = s.company_id
       LEFT JOIN companies c ON c.id = m.company_id
       LEFT JOIN staff st ON st.user_id = s.user_id
       WHERE s.id_hash = ?`,
    )
    .bind(await sha256(sessionId))
    .first<Record<string, string | null>>();
  if (!row || (row.expires_at as string) < now()) return null;
  return {
    userId: row.user_id as string,
    email: row.email as string,
    name: row.name,
    companyId: row.role ? row.company_id : null,
    companyName: row.company_name,
    companyStatus: row.company_status,
    companyKind: (row.company_kind as SessionInfo["companyKind"]) ?? null,
    trialEndsAt: row.trial_ends_at,
    role: (row.role as SessionInfo["role"]) ?? null,
    staffRole: (row.staff_role as SessionInfo["staffRole"]) ?? null,
  };
}

export async function endSession(db: Db, sessionId: string) {
  await db.prepare("DELETE FROM sessions WHERE id_hash = ?").bind(await sha256(sessionId)).run();
}

export async function setSessionCompany(db: Db, sessionId: string, userId: string, companyId: string) {
  await db.prepare("UPDATE sessions SET company_id = ? WHERE id_hash = ? AND user_id = ?").bind(companyId, await sha256(sessionId), userId).run();
}

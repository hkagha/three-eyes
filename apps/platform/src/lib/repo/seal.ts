/**
 * CV seal: a jobseeker's order, worked line by line by Three Eyes verifiers, issued as a
 * report with a code the jobseeker shares with employers. Three Eyes staff act through a
 * StaffScope; employers only ever reach a report through a valid code.
 */
import { type Db, type Stmt, newId, now } from "../db";
import { Forbidden, ensure } from "../scope";
import { auditStmt } from "./audit";
import { isEmail } from "./auth";

export type StaffRole = "verifier" | "super_admin";
export interface StaffScope { userId: string; role: StaffRole }
export type OrderStatus = "awaiting_payment" | "ai_check" | "waiting_jobseeker" | "human_checks" | "draft_review" | "issued" | "revoked";
export type Method = "registry" | "document" | "call" | "email";
export const METHODS: Method[] = ["registry", "document", "call", "email"];
export const REPORT_MONTHS = 36;
export const TURNAROUND_WORKING_DAYS = 10;

const MOVES: Partial<Record<OrderStatus, OrderStatus[]>> = {
  ai_check: ["waiting_jobseeker", "human_checks"],
  waiting_jobseeker: ["human_checks"],
  human_checks: ["waiting_jobseeker", "draft_review"],
  draft_review: ["human_checks"],
};
export const canMove = (from: OrderStatus, to: OrderStatus) => MOVES[from]?.includes(to) ?? false;

/** Adds working days (Monday to Friday). Public holidays are not yet taken into account. */
export function addWorkingDays(fromIso: string, days: number) {
  const d = new Date(fromIso);
  let left = days;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d.toISOString().slice(0, 10);
}
export function addMonths(fromIso: string, months: number) {
  const d = new Date(fromIso);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString();
}

// Crockford base32 without I, L, O, U, so a code read aloud or retyped can't be misread.
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function randomChars(n: number) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a].map((b) => ALPHABET[b & 31]).join("");
}
export const newCode = () => randomChars(12).replace(/(.{4})(?=.)/g, "$1-");
export function normaliseCode(input: string) {
  const c = input.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
  return c.length === 12 ? c.replace(/(.{4})(?=.)/g, "$1-") : null;
}

// ---------- Orders (jobseeker side) ----------

export interface NewOrder { storageKey: string; filename: string; mime: string; size: number; language?: string; priceMinor: number; currency: string }
export async function createOrder(db: Db, userId: string, o: NewOrder) {
  const id = newId("ord");
  const t = now();
  await db.batch([
    db.prepare("INSERT INTO seal_orders (id, user_id, price_minor, currency, cv_storage_key, cv_filename, cv_mime_type, cv_size_bytes, cv_language, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, userId, o.priceMinor, o.currency, o.storageKey, o.filename, o.mime, o.size, o.language ?? "en", t, t),
    auditStmt(db, { actor: userId, action: "seal_ordered", entity: "seal_order", entityId: id }),
  ]);
  return id;
}

/** Called when the payment provider confirms payment. Work starts and the turnaround clock runs. */
export async function markPaid(db: Db, orderId: string) {
  const t = now();
  const r = await db.prepare("UPDATE seal_orders SET status = 'ai_check', paid_at = ?, due_on = ?, updated_at = ? WHERE id = ? AND status = 'awaiting_payment'")
    .bind(t, addWorkingDays(t, TURNAROUND_WORKING_DAYS), t, orderId).run();
  if (r.meta.changes !== 1) return false;
  await auditStmt(db, { action: "seal_paid", entity: "seal_order", entityId: orderId }).run();
  return true;
}

// ---------- Verifier workspace ----------

export interface CaseRow {
  id: string; status: OrderStatus; due_on: string | null; created_at: string; paid_at: string | null;
  jobseeker: string; assigned_to: string | null; assignee: string | null; total: number; decided: number; pending_second: number;
}
export async function listCases(db: Db, st: StaffScope, filter: { status?: OrderStatus | "open"; mine?: boolean } = {}) {
  const where: string[] = ["o.status <> 'awaiting_payment'"];
  const args: unknown[] = [];
  if (filter.status === "open") where.push("o.status NOT IN ('issued','revoked')");
  else if (filter.status) { where.push("o.status = ?"); args.push(filter.status); }
  if (filter.mine || (await limitedToAssigned(db, st))) { where.push("o.assigned_to = ?"); args.push(st.userId); }
  const r = await db.prepare(
    `SELECT o.id, o.status, o.due_on, o.created_at, o.paid_at, COALESCE(u.name, u.email) AS jobseeker, o.assigned_to, a.name AS assignee,
            (SELECT COUNT(*) FROM seal_lines l WHERE l.order_id = o.id AND l.removed_at IS NULL) AS total,
            (SELECT COUNT(*) FROM seal_lines l WHERE l.order_id = o.id AND l.removed_at IS NULL AND l.status <> 'unchecked') AS decided,
            (SELECT COUNT(*) FROM seal_lines l WHERE l.order_id = o.id AND l.removed_at IS NULL AND l.needs_second = 1 AND l.approved_by IS NULL) AS pending_second
     FROM seal_orders o JOIN users u ON u.id = o.user_id LEFT JOIN users a ON a.id = o.assigned_to
     WHERE ${where.join(" AND ")}
     ORDER BY CASE WHEN o.due_on IS NULL THEN 1 ELSE 0 END, o.due_on, o.created_at`,
  ).bind(...args).all<CaseRow>();
  return r.results;
}

export interface SealLine {
  id: string; position: number; kind: string; title: string; organisation: string; period: string; source_text: string;
  status: "unchecked" | "verified" | "not_verified"; method: string; finding: string; checked_at: string | null; checked_by: string | null;
  checker: string | null; needs_second: number; approved_by: string | null; approver: string | null; approved_at: string | null;
}
export interface SealContact {
  id: string; line_id: string; contacted_on: string; channel: "call" | "email"; organisation: string; contact_role: string;
  outcome: string; summary: string; consent_to_show: number; contact_name: string | null; contact_phone: string | null; contact_email: string | null; logger: string | null;
}
export interface CaseDetail {
  order: { id: string; status: OrderStatus; due_on: string | null; paid_at: string | null; created_at: string; cv_filename: string; cv_mime_type: string; cv_storage_key: string; cv_language: string;
    report_number: string | null; issued_at: string | null; expires_at: string | null; revoked_at: string | null; assigned_to: string | null; assignee: string | null; jobseeker: string; jobseeker_email: string;
    draft_accepted_at: string | null; payment: string };
  lines: SealLine[];
  contacts: SealContact[];
  code: string | null;
}

export async function getCase(db: Db, st: StaffScope, id: string): Promise<CaseDetail | null> {
  try { await ensureCaseAccess(db, st, id); } catch { return null; }
  const order = await db.prepare(
    `SELECT o.id, o.status, o.due_on, o.paid_at, o.created_at, o.cv_filename, o.cv_mime_type, o.cv_storage_key, o.cv_language, o.report_number, o.issued_at, o.expires_at, o.revoked_at,
            o.assigned_to, a.name AS assignee, COALESCE(u.name, u.email) AS jobseeker, u.email AS jobseeker_email, o.draft_accepted_at, o.payment
     FROM seal_orders o JOIN users u ON u.id = o.user_id LEFT JOIN users a ON a.id = o.assigned_to WHERE o.id = ?`,
  ).bind(id).first<CaseDetail["order"]>();
  if (!order) return null;
  const [lines, contacts, code] = await Promise.all([
    db.prepare(`SELECT l.*, c.name AS checker, p.name AS approver FROM seal_lines l LEFT JOIN users c ON c.id = l.checked_by LEFT JOIN users p ON p.id = l.approved_by WHERE l.order_id = ? AND l.removed_at IS NULL ORDER BY l.position`).bind(id).all<SealLine>(),
    db.prepare(`SELECT k.*, u.name AS logger FROM seal_contacts k LEFT JOIN users u ON u.id = k.logged_by WHERE k.order_id = ? ORDER BY k.contacted_on, k.created_at`).bind(id).all<SealContact>(),
    db.prepare("SELECT code FROM report_codes WHERE order_id = ? AND deactivated_at IS NULL ORDER BY created_at DESC LIMIT 1").bind(id).first<{ code: string }>(),
  ]);
  await auditStmt(db, { actor: st.userId, action: "seal_case_viewed", entity: "seal_order", entityId: id }).run();
  return { order, lines: lines.results, contacts: contacts.results, code: code?.code ?? null };
}

/** A checker limited to assigned cases sees and works only the cases assigned to them. */
async function limitedToAssigned(db: Db, st: StaffScope) {
  if (st.role === "super_admin") return false;
  const r = await db.prepare("SELECT case_scope FROM staff WHERE user_id = ?").bind(st.userId).first<{ case_scope: string }>();
  return r?.case_scope === "assigned";
}
async function ensureCaseAccess(db: Db, st: StaffScope, id: string) {
  if (!(await limitedToAssigned(db, st))) return;
  const o = await db.prepare("SELECT assigned_to FROM seal_orders WHERE id = ?").bind(id).first<{ assigned_to: string | null }>();
  if (o?.assigned_to !== st.userId) throw new Forbidden("Case not found.");
}

const mail = (db: Db, to: string, subject: string, body: string, t = now()) =>
  db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, subject, body, t);
async function owner(db: Db, orderId: string) {
  const u = await db.prepare("SELECT u.email, u.name FROM seal_orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?").bind(orderId).first<{ email: string; name: string | null }>();
  return u ? { email: u.email, first: (u.name?.trim() || u.email).split(/[\s@]/)[0] } : null;
}

async function openOrder(db: Db, id: string, st: StaffScope) {
  const o = await db.prepare("SELECT id, status FROM seal_orders WHERE id = ?").bind(id).first<{ id: string; status: OrderStatus }>();
  if (!o) throw new Forbidden("Case not found.");
  await ensureCaseAccess(db, st, id);
  if (o.status === "issued" || o.status === "revoked" || o.status === "awaiting_payment") throw new Forbidden("This case can't be changed.");
  return o;
}

export async function assignCase(db: Db, st: StaffScope, id: string, toUserId: string | null) {
  if (await limitedToAssigned(db, st)) throw new Forbidden("Cases are assigned to you by a senior checker.");
  await openOrder(db, id, st);
  if (toUserId) {
    const ok = await db.prepare("SELECT user_id FROM staff WHERE user_id = ?").bind(toUserId).first();
    ensure(!!ok, "Only Three Eyes verifiers can be assigned.");
  }
  await db.batch([
    db.prepare("UPDATE seal_orders SET assigned_to = ?, updated_at = ? WHERE id = ?").bind(toUserId, now(), id),
    auditStmt(db, { actor: st.userId, action: "seal_assigned", entity: "seal_order", entityId: id, detail: { to: toUserId } }),
  ]);
}

export interface SealLineInput { kind: string; title: string; organisation?: string; period?: string; sourceText?: string }
export async function addSealLines(db: Db, st: StaffScope, orderId: string, lines: SealLineInput[]) {
  await openOrder(db, orderId, st);
  const start = await db.prepare("SELECT COALESCE(MAX(position), -1) + 1 AS p FROM seal_lines WHERE order_id = ?").bind(orderId).first<{ p: number }>();
  let p = start?.p ?? 0;
  const t = now();
  await db.batch([
    ...lines.map((l) => db.prepare("INSERT INTO seal_lines (id, order_id, position, kind, title, organisation, period, source_text, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(newId("sl"), orderId, p++, l.kind, l.title, l.organisation ?? "", l.period ?? "", l.sourceText ?? "", t)),
    auditStmt(db, { actor: st.userId, action: "seal_lines_added", entity: "seal_order", entityId: orderId, detail: { count: lines.length } }),
  ]);
}

async function lineOf(db: Db, st: StaffScope, lineId: string) {
  const l = await db.prepare("SELECT id, order_id, status, method, checked_by, needs_second, approved_by FROM seal_lines WHERE id = ?").bind(lineId)
    .first<{ id: string; order_id: string; status: string; method: string; checked_by: string | null; needs_second: number; approved_by: string | null }>();
  if (!l) throw new Forbidden("Line not found.");
  await openOrder(db, l.order_id, st);
  return l;
}

export interface ContactInput { contactedOn: string; channel: string; organisation: string; contactRole: string; outcome: string; summary: string; consentToShow: boolean; name?: string; phone?: string; email?: string }
export function validateContact(c: ContactInput) {
  const e: Record<string, string> = {};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.contactedOn) || c.contactedOn > now().slice(0, 10)) e.contactedOn = "Enter the date of the call or email. It can't be in the future.";
  if (!["call", "email"].includes(c.channel)) e.channel = "Choose call or email.";
  if (c.organisation.trim().length < 2) e.organisation = "Enter the organisation you contacted.";
  if (c.contactRole.trim().length < 2) e.contactRole = "Enter the contact's role, for example HR manager.";
  if (!["confirmed", "contradicted", "no_answer", "declined"].includes(c.outcome)) e.outcome = "Choose what came of it.";
  if (c.summary.trim().length < 5 && (c.outcome === "confirmed" || c.outcome === "contradicted")) e.summary = "Write what was confirmed or contradicted.";
  if (c.email && !isEmail(c.email)) e.email = "Check the email address.";
  return e;
}
export async function logContact(db: Db, st: StaffScope, lineId: string, c: ContactInput) {
  const l = await lineOf(db, st, lineId);
  const errors = validateContact(c);
  if (Object.keys(errors).length) return { errors };
  const id = newId("ct");
  // Without consent, the contact's personal details are not kept at all.
  const keep = c.consentToShow;
  await db.batch([
    db.prepare(`INSERT INTO seal_contacts (id, order_id, line_id, contacted_on, channel, organisation, contact_role, outcome, summary, consent_to_show, contact_name, contact_phone, contact_email, logged_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(id, l.order_id, lineId, c.contactedOn, c.channel, c.organisation.trim(), c.contactRole.trim(), c.outcome, c.summary.trim(), keep ? 1 : 0,
        keep ? c.name?.trim() || null : null, keep ? c.phone?.trim() || null : null, keep ? c.email?.trim() || null : null, st.userId, now()),
    auditStmt(db, { actor: st.userId, action: "seal_contact_logged", entity: "seal_line", entityId: lineId }),
  ]);
  return { id };
}

/**
 * Records the verifier's decision on a line. A Verified that rests only on a phone call is held
 * for a second verifier (four-eyes) before the report can go out.
 */
export async function decideLine(db: Db, st: StaffScope, lineId: string, d: { status: "verified" | "not_verified" | "unchecked"; method: string; finding: string }) {
  const l = await lineOf(db, st, lineId);
  if (d.status === "verified" && !METHODS.includes(d.method as Method)) return { error: "Choose how the line was verified." };
  if (d.status !== "unchecked" && d.finding.trim().length < 5) return { error: "Write the finding in a sentence. Employers read it with the evidence." };
  const t = now();
  const unchecked = d.status === "unchecked";
  const needsSecond = d.status === "verified" && d.method === "call" ? 1 : 0;
  await db.batch([
    db.prepare("UPDATE seal_lines SET status = ?, method = ?, finding = ?, checked_at = ?, checked_by = ?, needs_second = ?, approved_by = NULL, approved_at = NULL WHERE id = ?")
      .bind(d.status, unchecked ? "" : METHODS.includes(d.method as Method) ? d.method : "", unchecked ? "" : d.finding.trim(), unchecked ? null : t, unchecked ? null : st.userId, needsSecond, lineId),
    auditStmt(db, { actor: st.userId, action: "seal_line_decided", entity: "seal_line", entityId: lineId, detail: { status: d.status, method: d.method } }),
  ]);
  return { ok: true, needsSecond: needsSecond === 1 };
}

export async function approveLine(db: Db, st: StaffScope, lineId: string) {
  const l = await lineOf(db, st, lineId);
  if (!l.needs_second || l.approved_by) return { error: "This line doesn't need a second check." };
  if (l.checked_by === st.userId) return { error: "A different verifier must approve a Verified that rests on a phone call." };
  await db.batch([
    db.prepare("UPDATE seal_lines SET approved_by = ?, approved_at = ? WHERE id = ?").bind(st.userId, now(), lineId),
    auditStmt(db, { actor: st.userId, action: "seal_line_approved", entity: "seal_line", entityId: lineId }),
  ]);
  return { ok: true };
}

/** What still stands between a case and its report. Empty when it is ready. */
export async function blockers(db: Db, orderId: string) {
  const r = await db.prepare(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN status = 'unchecked' THEN 1 ELSE 0 END) AS open,
            SUM(CASE WHEN needs_second = 1 AND approved_by IS NULL THEN 1 ELSE 0 END) AS second
     FROM seal_lines WHERE order_id = ? AND removed_at IS NULL`,
  ).bind(orderId).first<{ total: number; open: number | null; second: number | null }>();
  const out: string[] = [];
  if (!r || r.total === 0) out.push("The case has no CV lines yet.");
  if (r?.open) out.push(`${r.open} ${r.open === 1 ? "line is" : "lines are"} not decided.`);
  if (r?.second) out.push(`${r.second} phone-only ${r.second === 1 ? "line needs" : "lines need"} a second verifier.`);
  return out;
}

export async function moveCase(db: Db, st: StaffScope, id: string, to: OrderStatus) {
  const o = await openOrder(db, id, st);
  if (!canMove(o.status, to)) return { error: "That step isn't possible from here." };
  if (to === "draft_review") {
    const b = await blockers(db, id);
    if (b.length) return { error: b.join(" ") };
  }
  const t = now();
  // The turnaround clock pauses while the jobseeker is answering and restarts when they are done.
  const due = to === "waiting_jobseeker" ? null : o.status === "waiting_jobseeker" ? addWorkingDays(t, TURNAROUND_WORKING_DAYS) : undefined;
  const stmts: Stmt[] = [
    due === undefined
      ? db.prepare("UPDATE seal_orders SET status = ?, draft_accepted_at = NULL, updated_at = ? WHERE id = ?").bind(to, t, id)
      : db.prepare("UPDATE seal_orders SET status = ?, due_on = ?, draft_accepted_at = NULL, updated_at = ? WHERE id = ?").bind(to, due, t, id),
    auditStmt(db, { actor: st.userId, action: "seal_status_changed", entity: "seal_order", entityId: id, detail: { from: o.status, to } }),
  ];
  if (to === "draft_review") {
    const u = await owner(db, id);
    if (u) stmts.push(mail(db, u.email, "Your CV seal draft is ready", `Hello ${u.first},\n\nWe've checked your CV. Look through the draft report: you can accept it, ask us to check a line again, or remove a line from your CV. We issue the report once you accept it.\n\nhttps://app.threeeyes.work/seal/my/${id}/\n\nThree Eyes`, t));
  }
  await db.batch(stmts);
  return { ok: true };
}

/** Issues the report: number, issue and expiry dates (36 months), and the first access code. */
export async function issueReport(db: Db, st: StaffScope, id: string) {
  const o = await openOrder(db, id, st);
  if (o.status !== "draft_review") return { error: "The jobseeker must have seen the draft before the report is issued." };
  const accepted = await db.prepare("SELECT draft_accepted_at FROM seal_orders WHERE id = ?").bind(id).first<{ draft_accepted_at: string | null }>();
  if (!accepted?.draft_accepted_at) return { error: "The jobseeker hasn't accepted the draft yet." };
  const b = await blockers(db, id);
  if (b.length) return { error: b.join(" ") };
  const t = now();
  const number = `TE-${t.slice(0, 4)}-${randomChars(6)}`;
  const code = newCode();
  await db.batch([
    db.prepare("UPDATE seal_orders SET status = 'issued', report_number = ?, issued_at = ?, expires_at = ?, issued_by = ?, updated_at = ? WHERE id = ? AND status = 'draft_review'")
      .bind(number, t, addMonths(t, REPORT_MONTHS), st.userId, t, id),
    db.prepare("INSERT INTO report_codes (code, order_id, created_at) VALUES (?, ?, ?)").bind(code, id, t),
    auditStmt(db, { actor: st.userId, action: "seal_issued", entity: "seal_order", entityId: id, detail: { report: number } }),
    ...(await owner(db, id).then((u) => u ? [mail(db, u.email, "Your CV seal report is ready", `Hello ${u.first},\n\nYour CV seal report ${number} is issued and valid for ${REPORT_MONTHS} months.\n\nYour code for employers: ${code}\nEmployers enter it at https://app.threeeyes.work/report/ and you can see who opened your report.\n\nhttps://app.threeeyes.work/seal/my/${id}/\n\nThree Eyes`, t)] : [])),
  ]);
  return { ok: true, number, code };
}

export async function revokeReport(db: Db, st: StaffScope, id: string, reason: string) {
  ensure(st.role === "super_admin", "Only a super admin can revoke a report.");
  if (reason.trim().length < 10) return { error: "Write why the report is revoked." };
  const r = await db.prepare("UPDATE seal_orders SET status = 'revoked', revoked_at = ?, revoked_reason = ?, updated_at = ? WHERE id = ? AND status = 'issued'").bind(now(), reason.trim(), now(), id).run();
  if (r.meta.changes !== 1) return { error: "Only an issued report can be revoked." };
  await auditStmt(db, { actor: st.userId, action: "seal_revoked", entity: "seal_order", entityId: id }).run();
  return { ok: true };
}

/** Jobseeker replaces the code. At most once a month; the old code stops working at once. */
export async function replaceCode(db: Db, userId: string, orderId: string) {
  const o = await db.prepare("SELECT id FROM seal_orders WHERE id = ? AND user_id = ? AND status = 'issued'").bind(orderId, userId).first();
  if (!o) return { error: "Report not found." };
  const last = await db.prepare("SELECT created_at FROM report_codes WHERE order_id = ? ORDER BY created_at DESC LIMIT 1").bind(orderId).first<{ created_at: string }>();
  if (last) {
    const next = addMonths(last.created_at, 1);
    if (next > now()) return { error: "You can replace the code once a month.", nextAllowed: next.slice(0, 10) };
  }
  const code = newCode();
  const t = now();
  await db.batch([
    db.prepare("UPDATE report_codes SET deactivated_at = ? WHERE order_id = ? AND deactivated_at IS NULL").bind(t, orderId),
    db.prepare("INSERT INTO report_codes (code, order_id, created_at) VALUES (?, ?, ?)").bind(code, orderId, t),
    auditStmt(db, { actor: userId, action: "seal_code_replaced", entity: "seal_order", entityId: orderId }),
  ]);
  return { code };
}

// ---------- Employer portal ----------

// Employers sign in with a work email. Common personal mail providers are refused.
const PERSONAL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "hotmail.se", "live.com", "live.se", "msn.com", "yahoo.com", "yahoo.se", "icloud.com", "me.com", "mac.com",
  "proton.me", "protonmail.com", "aol.com", "gmx.com", "gmx.net", "mail.com", "yandex.com", "wp.pl", "o2.pl", "onet.pl", "interia.pl", "inbox.lv", "mail.ee", "telia.com", "online.no",
]);
export const isWorkEmail = (email: string) => !PERSONAL_DOMAINS.has(email.split("@")[1]?.toLowerCase() ?? "");

export interface EmployerInput { companyName: string; orgNumber: string; country: string; hiringFor: string }
export async function getEmployer(db: Db, userId: string) {
  return db.prepare("SELECT company_name, org_number, country, hiring_for FROM employer_viewers WHERE user_id = ?").bind(userId).first<{ company_name: string; org_number: string; country: string; hiring_for: string }>();
}
export async function registerEmployer(db: Db, userId: string, email: string, e: EmployerInput) {
  const errors: Record<string, string> = {};
  if (!isWorkEmail(email)) errors.email = "Sign in with your work email. Personal addresses can't be used to view reports.";
  if (e.companyName.trim().length < 2) errors.companyName = "Enter your company's name.";
  if (e.orgNumber.trim().length < 4) errors.orgNumber = "Enter your company's organisation number.";
  if (!["SE", "FI", "NO", "DK", "EE", "LV", "LT", "PL"].includes(e.country)) errors.country = "Choose the country.";
  if (e.hiringFor.trim().length < 2) errors.hiringFor = "Enter the role you are hiring for.";
  if (Object.keys(errors).length) return { errors };
  await db.batch([
    db.prepare(`INSERT INTO employer_viewers (user_id, company_name, org_number, country, hiring_for, created_at) VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT (user_id) DO UPDATE SET company_name = excluded.company_name, org_number = excluded.org_number, country = excluded.country, hiring_for = excluded.hiring_for`)
      .bind(userId, e.companyName.trim(), e.orgNumber.trim(), e.country, e.hiringFor.trim(), now()),
    auditStmt(db, { actor: userId, action: "employer_registered", entity: "user", entityId: userId }),
  ]);
  return { ok: true };
}

export type CodeState = "valid" | "expired" | "revoked" | "replaced" | "unknown";
export async function codeState(db: Db, input: string): Promise<{ state: CodeState; code: string | null; orderId?: string }> {
  const code = normaliseCode(input);
  if (!code) return { state: "unknown", code: null };
  const r = await db.prepare("SELECT c.order_id, c.deactivated_at, o.status, o.expires_at FROM report_codes c JOIN seal_orders o ON o.id = c.order_id WHERE c.code = ?").bind(code)
    .first<{ order_id: string; deactivated_at: string | null; status: OrderStatus; expires_at: string | null }>();
  if (!r) return { state: "unknown", code };
  if (r.status === "revoked") return { state: "revoked", code, orderId: r.order_id };
  if (r.deactivated_at) return { state: "replaced", code };
  if (!r.expires_at || r.expires_at < now()) return { state: "expired", code };
  return { state: "valid", code, orderId: r.order_id };
}

export interface EmployerReport {
  number: string; name: string; issued_at: string; expires_at: string;
  lines: (Pick<SealLine, "id" | "kind" | "title" | "organisation" | "period" | "status" | "method" | "finding" | "checked_at"> & { checker: string | null;
    contacts: { contacted_on: string; channel: string; organisation: string; contact_role: string; outcome: string; summary: string; name: string | null; phone: string | null; email: string | null }[] })[];
}

/** Shows a report to a registered employer. Every view is logged and visible to the jobseeker. */
export async function viewReport(db: Db, viewerUserId: string, input: string): Promise<{ state: CodeState; report?: EmployerReport; company?: string }> {
  const s = await codeState(db, input);
  if (s.state !== "valid") return { state: s.state };
  const emp = await getEmployer(db, viewerUserId);
  if (!emp) throw new Forbidden("Register as an employer first.");
  const o = await db.prepare("SELECT o.report_number, o.issued_at, o.expires_at, COALESCE(u.name, 'Name not given') AS name FROM seal_orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?").bind(s.orderId)
    .first<{ report_number: string; issued_at: string; expires_at: string; name: string }>();
  const [lines, contacts] = await Promise.all([
    db.prepare("SELECT l.id, l.kind, l.title, l.organisation, l.period, l.status, l.method, l.finding, l.checked_at, c.name AS checker FROM seal_lines l LEFT JOIN users c ON c.id = l.checked_by WHERE l.order_id = ? AND l.removed_at IS NULL ORDER BY l.position").bind(s.orderId).all<EmployerReport["lines"][number]>(),
    db.prepare("SELECT line_id, contacted_on, channel, organisation, contact_role, outcome, summary, consent_to_show, contact_name, contact_phone, contact_email FROM seal_contacts WHERE order_id = ? ORDER BY contacted_on").bind(s.orderId).all<SealContact & { line_id: string }>(),
  ]);
  await db.batch([
    db.prepare("INSERT INTO report_views (id, order_id, code, viewer_user_id, company_name, hiring_for, viewed_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(newId("rv"), s.orderId, s.code, viewerUserId, emp.company_name, emp.hiring_for, now()),
    auditStmt(db, { actor: viewerUserId, action: "seal_report_viewed", entity: "seal_order", entityId: s.orderId!, detail: { company: emp.company_name } }),
  ]);
  return {
    state: "valid",
    company: emp.company_name,
    report: {
      number: o!.report_number, name: o!.name, issued_at: o!.issued_at, expires_at: o!.expires_at,
      lines: lines.results.map((l) => ({
        ...l,
        contacts: contacts.results.filter((c) => c.line_id === l.id).map((c) => ({
          contacted_on: c.contacted_on, channel: c.channel, organisation: c.organisation, contact_role: c.contact_role, outcome: c.outcome, summary: c.summary,
          name: c.consent_to_show ? c.contact_name : null, phone: c.consent_to_show ? c.contact_phone : null, email: c.consent_to_show ? c.contact_email : null,
        })),
      })),
    },
  };
}

/** The jobseeker's own list of who opened the report. */
export async function reportViews(db: Db, userId: string, orderId: string) {
  const r = await db.prepare("SELECT v.company_name, v.hiring_for, v.viewed_at FROM report_views v JOIN seal_orders o ON o.id = v.order_id WHERE v.order_id = ? AND o.user_id = ? ORDER BY v.viewed_at DESC").bind(orderId, userId)
    .all<{ company_name: string; hiring_for: string; viewed_at: string }>();
  return r.results;
}

export { limitedToAssigned, ensureCaseAccess };

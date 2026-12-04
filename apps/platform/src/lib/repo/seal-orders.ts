/**
 * CV seal, the jobseeker's side: ordering the seal, following the case, answering the draft and
 * managing the issued report. During the pilot the seal is free, so an order starts work straight
 * away; checkout slots in at `placeOrder` later (create the order, take payment, then `markPaid`).
 */
import { type Db, type Stmt, newId, now } from "../db";
import type { Files } from "../files";
import { auditStmt } from "./audit";
import { sniffCv, safeName, MAX_CV_BYTES } from "./documents";
import { type OrderStatus, createOrder, markPaid, addWorkingDays, TURNAROUND_WORKING_DAYS } from "./seal";
import { newSealLink } from "./seal-questions";

/** The list price, shown so pilot users know what the seal normally costs. */
export const SEAL_PRICE = { minor: 149000, currency: "SEK" };
/** While true, orders are free and skip payment. */
export const PILOT_FREE = true;
export const fmtPrice = (minor: number, currency: string) => `${currency} ${(minor / 100).toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;

export const CV_LANGUAGES: Record<string, string> = { en: "English", sv: "Swedish", fi: "Finnish", no: "Norwegian", da: "Danish", et: "Estonian", lv: "Latvian", lt: "Lithuanian", pl: "Polish" };

/** Shown next to the checkbox and stored with the order, word for word. */
export const START_CONSENT =
  "I ask Three Eyes to start checking my CV straight away. I understand that once the report is issued I can no longer withdraw from the order.";

const send = (db: Db, to: string, subject: string, body: string, t = now()) =>
  db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, subject, body, t);
const firstName = (n: string | null, email: string) => (n?.trim() || email).split(/[\s@]/)[0];

export interface OrderInput { name: string; language: string; consent: boolean; cv: { name: string; bytes: Uint8Array } | null }

export async function placeOrder(db: Db, files: Files, user: { id: string; email: string; name: string | null }, i: OrderInput, origin: string) {
  const errors: Record<string, string> = {};
  const name = i.name.trim();
  if (name.length < 2 || name.length > 120) errors.name = "Enter your full name as it should appear on the report.";
  if (!CV_LANGUAGES[i.language]) errors.language = "Choose the language your CV is written in.";
  if (!i.consent) errors.consent = "Tick the box so we can start. Without it we can't take the order.";
  let mime: string | null = null;
  if (!i.cv || !i.cv.bytes.byteLength) errors.cv = "Choose your CV.";
  else if (i.cv.bytes.byteLength > MAX_CV_BYTES) errors.cv = "The file is larger than 10 MB. Save it as a smaller PDF and try again.";
  else if (!(mime = sniffCv(i.cv.bytes))) errors.cv = "Upload your CV as a PDF or Word (.docx) file.";
  if (Object.keys(errors).length) return { errors };

  const open = await db.prepare("SELECT id FROM seal_orders WHERE user_id = ? AND status NOT IN ('issued','revoked','awaiting_payment') LIMIT 1").bind(user.id).first<{ id: string }>();
  if (open) return { errors: { form: "You already have a CV seal in progress. You can order a new one when it's issued." } };

  const key = `seal/${user.id}/cv/${newId("doc")}`;
  await files.put(key, i.cv!.bytes, { httpMetadata: { contentType: mime! } });
  const id = await createOrder(db, user.id, {
    storageKey: key, filename: safeName(i.cv!.name), mime: mime!, size: i.cv!.bytes.byteLength, language: i.language,
    priceMinor: PILOT_FREE ? 0 : SEAL_PRICE.minor, currency: SEAL_PRICE.currency,
  });
  const t = now();
  const stmts: Stmt[] = [
    db.prepare("UPDATE seal_orders SET payment = ?, start_consent_at = ?, start_consent_text = ? WHERE id = ?").bind(PILOT_FREE ? "pilot_free" : "none", t, START_CONSENT, id),
  ];
  if (!user.name || user.name.trim() !== name) stmts.push(db.prepare("UPDATE users SET name = ? WHERE id = ?").bind(name, user.id));
  await db.batch(stmts);
  // Free during the pilot: work starts at once, as it would after payment.
  if (PILOT_FREE) await markPaid(db, id);

  const staff = (await db.prepare("SELECT u.email FROM staff s JOIN users u ON u.id = s.user_id").all<{ email: string }>()).results;
  await db.batch([
    send(db, user.email, "We've received your CV seal order",
      `Hello ${firstName(name, user.email)},\n\nThank you. We've received your CV and started checking it. You'll get the report within ${TURNAROUND_WORKING_DAYS} working days after you've answered any questions we send you.\n\nFollow your order here:\n${origin}/seal/my/\n\nThree Eyes`, t),
    ...staff.map((s) => send(db, s.email, "New CV seal order", `A new CV seal order is waiting in the verification desk.\n\n${origin}/staff/cases/${id}/\n\nThree Eyes`, t)),
  ]);
  return { id };
}

export interface MyOrder {
  id: string; status: OrderStatus; created_at: string; due_on: string | null; cv_filename: string; cv_language: string; price_minor: number; currency: string; payment: string;
  report_number: string | null; issued_at: string | null; expires_at: string | null; revoked_at: string | null; draft_accepted_at: string | null;
  open_questions: number;
}
export async function myOrders(db: Db, userId: string) {
  return (await db.prepare(
    `SELECT o.id, o.status, o.created_at, o.due_on, o.cv_filename, o.cv_language, o.price_minor, o.currency, o.payment, o.report_number, o.issued_at, o.expires_at, o.revoked_at, o.draft_accepted_at,
            (SELECT COUNT(*) FROM seal_questions q WHERE q.order_id = o.id AND q.status = 'sent') AS open_questions
     FROM seal_orders o WHERE o.user_id = ? AND o.status <> 'awaiting_payment' ORDER BY o.created_at DESC`,
  ).bind(userId).all<MyOrder>()).results;
}
export const hasOrders = async (db: Db, userId: string) => !!(await db.prepare("SELECT 1 FROM seal_orders WHERE user_id = ? LIMIT 1").bind(userId).first());

async function ownOrder(db: Db, userId: string, orderId: string) {
  return db.prepare("SELECT o.id, o.status, o.assigned_to, o.draft_accepted_at FROM seal_orders o WHERE o.id = ? AND o.user_id = ?").bind(orderId, userId)
    .first<{ id: string; status: OrderStatus; assigned_to: string | null; draft_accepted_at: string | null }>();
}

export interface DraftLine { id: string; kind: string; title: string; organisation: string; period: string; status: "unchecked" | "verified" | "not_verified"; finding: string }
/** The report as it stands, for the jobseeker: every line kept on the CV with its result. */
export async function draftLines(db: Db, userId: string, orderId: string) {
  if (!(await ownOrder(db, userId, orderId))) return null;
  return (await db.prepare(
    `SELECT l.id, l.kind, l.title, l.organisation, l.period, l.status, l.finding
     FROM seal_lines l WHERE l.order_id = ? AND l.removed_at IS NULL ORDER BY l.position`,
  ).bind(orderId).all<DraftLine>()).results;
}

/** A fresh link to the page where the jobseeker answers questions and names references. */
export async function questionsLink(db: Db, userId: string, orderId: string) {
  const o = await ownOrder(db, userId, orderId);
  if (!o || o.status === "issued" || o.status === "revoked") return null;
  const l = await newSealLink(db, orderId);
  await l.stmt.run();
  return `/seal/?t=${encodeURIComponent(l.token)}`;
}

async function notifyVerifier(db: Db, assignedTo: string | null, subject: string, body: string): Promise<Stmt[]> {
  if (!assignedTo) return [];
  const v = await db.prepare("SELECT email FROM users WHERE id = ?").bind(assignedTo).first<{ email: string }>();
  return v ? [send(db, v.email, subject, body)] : [];
}

/** The jobseeker accepts the draft. The verifiers can then issue the report. */
export async function acceptDraft(db: Db, userId: string, orderId: string, origin: string) {
  const o = await ownOrder(db, userId, orderId);
  if (!o || o.status !== "draft_review") return { error: "There is no draft to accept right now." };
  if (o.draft_accepted_at) return { ok: true as const };
  const t = now();
  await db.batch([
    db.prepare("UPDATE seal_orders SET draft_accepted_at = ?, updated_at = ? WHERE id = ? AND status = 'draft_review'").bind(t, t, orderId),
    auditStmt(db, { actor: userId, action: "seal_draft_accepted", entity: "seal_order", entityId: orderId }),
    ...(await notifyVerifier(db, o.assigned_to, "Draft accepted: ready to issue", `The jobseeker accepted the draft. The report can be issued.\n\n${origin}/staff/cases/${orderId}/\n\nThree Eyes`)),
  ]);
  return { ok: true as const };
}

/**
 * The jobseeker asks for a Not verified line to be checked again, with what they want us to know.
 * The case goes back to checking and the turnaround clock restarts.
 */
export async function correctLine(db: Db, userId: string, orderId: string, lineId: string, message: string, origin: string) {
  const o = await ownOrder(db, userId, orderId);
  if (!o || o.status !== "draft_review") return { error: "You can ask for a correction while the draft is with you." };
  const m = message.trim();
  if (m.length < 5) return { error: "Tell us what is wrong with the line, or what we should check." };
  if (m.length > 2000) return { error: "Keep it under 2,000 characters." };
  const line = await db.prepare("SELECT id FROM seal_lines WHERE id = ? AND order_id = ? AND removed_at IS NULL").bind(lineId, orderId).first();
  if (!line) return { error: "Line not found." };
  const t = now();
  await db.batch([
    db.prepare("INSERT INTO seal_draft_requests (id, order_id, line_id, kind, message, created_at) VALUES (?, ?, ?, 'correct', ?, ?)").bind(newId("sdr"), orderId, lineId, m, t),
    db.prepare("UPDATE seal_lines SET status = 'unchecked', method = '', finding = '', checked_at = NULL, checked_by = NULL, needs_second = 0, approved_by = NULL, approved_at = NULL WHERE id = ?").bind(lineId),
    db.prepare("UPDATE seal_orders SET status = 'human_checks', draft_accepted_at = NULL, due_on = ?, updated_at = ? WHERE id = ?").bind(addWorkingDays(t, TURNAROUND_WORKING_DAYS), t, orderId),
    auditStmt(db, { actor: userId, action: "seal_line_correction_requested", entity: "seal_order", entityId: orderId, detail: { line: lineId } }),
    auditStmt(db, { actor: userId, action: "seal_status_changed", entity: "seal_order", entityId: orderId, detail: { from: "draft_review", to: "human_checks", reason: "jobseeker asked for a correction" } }),
    ...(await notifyVerifier(db, o.assigned_to, "Correction asked on a CV seal draft", `The jobseeker asked for a line to be checked again. The case is back in checking with a new due date.\n\n${origin}/staff/cases/${orderId}/\n\nThree Eyes`)),
  ]);
  return { ok: true as const };
}

/** The jobseeker removes a line from their CV. It is left out of the report. */
export async function removeLine(db: Db, userId: string, orderId: string, lineId: string) {
  const o = await ownOrder(db, userId, orderId);
  if (!o || o.status !== "draft_review") return { error: "You can remove lines while the draft is with you." };
  const left = await db.prepare("SELECT COUNT(*) AS n FROM seal_lines WHERE order_id = ? AND removed_at IS NULL").bind(orderId).first<{ n: number }>();
  if ((left?.n ?? 0) <= 1) return { error: "A report needs at least one line." };
  const t = now();
  const r = await db.prepare("UPDATE seal_lines SET removed_at = ? WHERE id = ? AND order_id = ? AND removed_at IS NULL").bind(t, lineId, orderId).run();
  if (r.meta.changes !== 1) return { error: "Line not found." };
  await db.batch([
    db.prepare("INSERT INTO seal_draft_requests (id, order_id, line_id, kind, created_at) VALUES (?, ?, ?, 'remove', ?)").bind(newId("sdr"), orderId, lineId, t),
    auditStmt(db, { actor: userId, action: "seal_line_removed", entity: "seal_order", entityId: orderId, detail: { line: lineId } }),
  ]);
  return { ok: true as const };
}

export interface DraftRequest { id: string; kind: "correct" | "remove"; message: string; created_at: string; title: string }
/** For the verifiers: what the jobseeker asked for at draft review. */
export async function draftRequests(db: Db, orderId: string) {
  return (await db.prepare("SELECT r.id, r.kind, r.message, r.created_at, l.title FROM seal_draft_requests r JOIN seal_lines l ON l.id = r.line_id WHERE r.order_id = ? ORDER BY r.created_at DESC").bind(orderId).all<DraftRequest>()).results;
}

/** The issued report, for its owner: the active code and every line with its result. */
export async function myReport(db: Db, userId: string, orderId: string) {
  const o = await db.prepare(
    `SELECT o.id, o.status, o.report_number, o.issued_at, o.expires_at, o.revoked_at, COALESCE(u.name, u.email) AS name,
            (SELECT code FROM report_codes c WHERE c.order_id = o.id AND c.deactivated_at IS NULL ORDER BY c.created_at DESC LIMIT 1) AS code,
            (SELECT created_at FROM report_codes c WHERE c.order_id = o.id ORDER BY c.created_at DESC LIMIT 1) AS code_created_at
     FROM seal_orders o JOIN users u ON u.id = o.user_id WHERE o.id = ? AND o.user_id = ? AND o.status IN ('issued','revoked')`,
  ).bind(orderId, userId).first<{ id: string; status: OrderStatus; report_number: string; issued_at: string; expires_at: string; revoked_at: string | null; name: string; code: string | null; code_created_at: string | null }>();
  if (!o) return null;
  const lines = (await db.prepare("SELECT id, kind, title, organisation, period, status, finding FROM seal_lines WHERE order_id = ? AND removed_at IS NULL ORDER BY position").bind(orderId).all<DraftLine>()).results;
  return { ...o, lines };
}

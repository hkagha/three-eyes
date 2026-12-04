/**
 * CV seal: the verifiers' questions to the jobseeker, in rounds, and the jobseeker's own page,
 * opened with an emailed link, where they answer, attach documents and name references that the
 * verifiers can contact. Sending a round pauses the turnaround clock; it restarts when every
 * question is answered.
 */
import { type Db, type Stmt, newId, now } from "../db";
import type { Files } from "../files";
import { randomToken, sha256 } from "../crypto";
import { auditStmt } from "./audit";
import { storeEvidence, type EvidenceUpload } from "./evidence";
import { type StaffScope, type OrderStatus, canMove, addWorkingDays, TURNAROUND_WORKING_DAYS, ensureCaseAccess } from "./seal";
import { isEmail } from "./auth";

const LINK_DAYS = 60;
const send = (db: Db, to: string, mail: [string, string], t = now()) =>
  db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, mail[0], mail[1], t);
const firstName = (n: string) => n.split(/[\s@]/)[0] || n;

export interface SealQuestion { id: string; line_id: string | null; line: string | null; question: string; wants_document: number; round: number; status: "draft" | "sent" | "answered"; answer: string | null; asker: string | null; created_at: string; sent_at: string | null; answered_at: string | null; files: SealFile[] }
export interface SealFile { id: string; question_id: string | null; filename: string; mime_type: string; size_bytes: number; created_at: string }
export interface SealReference { id: string; line_id: string | null; line: string | null; name: string; relation: string; organisation: string; email: string; phone: string; created_at: string }
export interface SealRound { round: number; message: string; sent_at: string; sender: string | null }

/* ------------------------------------------------------------------------- Verifier side --- */

async function order(db: Db, id: string) {
  return db.prepare("SELECT o.id, o.status, o.assigned_to, COALESCE(u.name, u.email) AS name, u.email FROM seal_orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?").bind(id)
    .first<{ id: string; status: OrderStatus; assigned_to: string | null; name: string; email: string }>();
}
const workable = (s: OrderStatus) => s === "ai_check" || s === "waiting_jobseeker" || s === "human_checks" || s === "draft_review";

export async function caseQuestions(db: Db, st: StaffScope, orderId: string) {
  await ensureCaseAccess(db, st, orderId);
  const [qs, fs, refs, rounds] = await Promise.all([
    db.prepare(`SELECT q.id, q.line_id, l.title AS line, q.question, q.wants_document, q.round, q.status, q.answer, COALESCE(NULLIF(u.name, ''), u.email) AS asker, q.created_at, q.sent_at, q.answered_at
      FROM seal_questions q LEFT JOIN seal_lines l ON l.id = q.line_id LEFT JOIN users u ON u.id = q.asked_by WHERE q.order_id = ? AND q.status <> 'cancelled' ORDER BY q.round, q.created_at`).bind(orderId).all<Omit<SealQuestion, "files">>(),
    db.prepare("SELECT id, question_id, filename, mime_type, size_bytes, created_at FROM seal_files WHERE order_id = ? ORDER BY created_at").bind(orderId).all<SealFile>(),
    db.prepare("SELECT r.id, r.line_id, l.title AS line, r.name, r.relation, r.organisation, r.email, r.phone, r.created_at FROM seal_references r LEFT JOIN seal_lines l ON l.id = r.line_id WHERE r.order_id = ? ORDER BY r.created_at").bind(orderId).all<SealReference>(),
    db.prepare("SELECT r.round, r.message, r.sent_at, COALESCE(NULLIF(u.name, ''), u.email) AS sender FROM seal_rounds r LEFT JOIN users u ON u.id = r.sent_by WHERE r.order_id = ? ORDER BY r.round").bind(orderId).all<SealRound>(),
  ]);
  return { questions: qs.results.map((q) => ({ ...q, files: fs.results.filter((f) => f.question_id === q.id) })), references: refs.results, rounds: rounds.results };
}

export async function addSealQuestion(db: Db, st: StaffScope, orderId: string, question: string, lineId?: string, wantsDocument = false) {
  await ensureCaseAccess(db, st, orderId);
  const o = await order(db, orderId);
  if (!o || !workable(o.status)) return { error: "Questions can't be added to this case now." };
  const q = question.trim();
  if (q.length < 5 || q.length > 600) return { error: "Write the question, up to 600 characters." };
  if (await db.prepare("SELECT 1 AS x FROM seal_questions WHERE order_id = ? AND question = ? AND status IN ('draft','sent')").bind(orderId, q).first()) return { error: "You have already asked this." };
  const line = lineId ? await db.prepare("SELECT id FROM seal_lines WHERE id = ? AND order_id = ?").bind(lineId, orderId).first<{ id: string }>() : null;
  await db.prepare("INSERT INTO seal_questions (id, order_id, line_id, question, wants_document, asked_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(newId("sq"), orderId, line?.id ?? null, q, wantsDocument ? 1 : 0, st.userId, now()).run();
  return { ok: true as const };
}

export async function removeSealQuestion(db: Db, st: StaffScope, orderId: string, id: string) {
  await ensureCaseAccess(db, st, orderId);
  await db.prepare("UPDATE seal_questions SET status = 'cancelled' WHERE id = ? AND order_id = ? AND status IN ('draft','sent')").bind(id, orderId).run();
  await maybeResume(db, orderId);
  return { ok: true as const };
}

export function defaultSealMessage(name: string, n: number, round: number, wantsDocs: boolean) {
  return `Hello ${firstName(name)},

${round > 1 ? `Thank you for your answers. We have ${n === 1 ? "one more question" : "a few more questions"} about your CV` : `We are checking your CV and have ${n === 1 ? "a question" : "some questions"} for you`}.${wantsDocs ? (n === 1 ? " A document such as a certificate, a diploma or a reference letter would help, if you have one." : " For some of them, a document such as a certificate, a diploma or a reference letter would help, if you have one.") : ""}

If someone can confirm a part of your CV, such as a former manager, you can add them as a reference on the same page. We contact them only about what is in your CV.

While we wait for your answers, the 10 working days for your report are paused. They start again when you have answered.

The Three Eyes verification team`;
}

export async function nextSealRound(db: Db, orderId: string) {
  const r = await db.prepare(`SELECT COALESCE(u.name, u.email) AS name, (SELECT COALESCE(MAX(round), 0) FROM seal_rounds WHERE order_id = o.id) AS last,
      (SELECT COUNT(*) FROM seal_questions WHERE order_id = o.id AND status = 'draft') AS drafts,
      (SELECT COUNT(*) FROM seal_questions WHERE order_id = o.id AND status = 'draft' AND wants_document = 1) AS docs
    FROM seal_orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?`).bind(orderId).first<{ name: string; last: number; drafts: number; docs: number }>();
  if (!r) return null;
  const round = r.last + 1;
  return { round, drafts: r.drafts, message: defaultSealMessage(r.name, r.drafts, round, r.docs > 0) };
}

export async function newSealLink(db: Db, orderId: string) {
  const token = randomToken(24);
  const t = new Date();
  return { token, stmt: db.prepare("INSERT INTO seal_links (token_hash, order_id, created_at, expires_at) VALUES (?, ?, ?, ?)").bind(await sha256(token), orderId, t.toISOString(), new Date(t.getTime() + LINK_DAYS * 86400_000).toISOString()) };
}

/** Sends the draft questions as the next round and pauses the turnaround clock while the jobseeker answers. */
export async function sendSealRound(db: Db, st: StaffScope, orderId: string, origin: string, message?: string) {
  await ensureCaseAccess(db, st, orderId);
  const o = await order(db, orderId);
  if (!o || !workable(o.status)) return { error: "Questions can't be sent for this case now." };
  const next = await nextSealRound(db, orderId);
  if (!next?.drafts) return { error: "Add a question first." };
  const text = (message ?? "").trim() || next.message;
  if (text.length > 4000) return { error: "Keep the message under 4,000 characters." };
  const link = await newSealLink(db, orderId);
  const t = now();
  const stmts: Stmt[] = [
    db.prepare("UPDATE seal_questions SET status = 'sent', sent_at = ?, round = ? WHERE order_id = ? AND status = 'draft'").bind(t, next.round, orderId),
    db.prepare("INSERT INTO seal_rounds (id, order_id, round, message, sent_by, sent_at) VALUES (?, ?, ?, ?, ?, ?)").bind(newId("srd"), orderId, next.round, text, st.userId, t),
    link.stmt,
    send(db, o.email, [`${next.drafts === 1 ? "A question" : "Questions"} about your CV seal`, `${text.trim()}\n\nAnswer on your page:\n${origin}/seal/?t=${link.token}\nThe link works for ${LINK_DAYS} days.\n\nThree Eyes`], t),
    auditStmt(db, { actor: st.userId, action: "seal_questions_sent", entity: "seal_order", entityId: orderId, detail: { count: next.drafts, round: next.round } }),
  ];
  if (o.status !== "waiting_jobseeker" && canMove(o.status, "waiting_jobseeker")) {
    stmts.push(
      db.prepare("UPDATE seal_orders SET status = 'waiting_jobseeker', due_on = NULL, updated_at = ? WHERE id = ?").bind(t, orderId),
      auditStmt(db, { actor: st.userId, action: "seal_status_changed", entity: "seal_order", entityId: orderId, detail: { from: o.status, to: "waiting_jobseeker" } }),
    );
  }
  await db.batch(stmts);
  return { ok: true as const };
}

/** When nothing is left to answer, the case goes back to the verifiers and the clock restarts. */
async function maybeResume(db: Db, orderId: string) {
  const o = await order(db, orderId);
  if (!o || o.status !== "waiting_jobseeker") return false;
  const left = await db.prepare("SELECT COUNT(*) AS n FROM seal_questions WHERE order_id = ? AND status = 'sent'").bind(orderId).first<{ n: number }>();
  if (left?.n) return false;
  const t = now();
  const stmts: Stmt[] = [
    db.prepare("UPDATE seal_orders SET status = 'human_checks', due_on = ?, updated_at = ? WHERE id = ? AND status = 'waiting_jobseeker'").bind(addWorkingDays(t, TURNAROUND_WORKING_DAYS), t, orderId),
    auditStmt(db, { action: "seal_status_changed", entity: "seal_order", entityId: orderId, detail: { from: "waiting_jobseeker", to: "human_checks", reason: "all questions answered" } }),
  ];
  if (o.assigned_to) {
    const v = await db.prepare("SELECT email FROM users WHERE id = ?").bind(o.assigned_to).first<{ email: string }>();
    if (v?.email) stmts.push(send(db, v.email, [`Answers in for a CV seal case`, `The jobseeker has answered every question on a case assigned to you. The case is back in checking, with a new due date.\n\nOpen it in the staff area: https://app.threeeyes.work/staff/cases/${orderId}/\n\nThree Eyes`], t));
  }
  await db.batch(stmts);
  return true;
}

export async function openSealFile(db: Db, st: StaffScope, fileId: string) {
  const f = await db.prepare("SELECT order_id, storage_key, filename, mime_type FROM seal_files WHERE id = ?").bind(fileId).first<{ order_id: string; storage_key: string; filename: string; mime_type: string }>();
  if (!f) return null;
  try { await ensureCaseAccess(db, st, f.order_id); } catch { return null; }
  await auditStmt(db, { actor: st.userId, action: "seal_document_opened", entity: "seal_order", entityId: f.order_id, detail: { file: fileId } }).run();
  return f;
}

/* ------------------------------------------------------------------------ Jobseeker side --- */

export interface SealPortal {
  token: string; orderId: string; status: OrderStatus; name: string;
  questions: { id: string; question: string; answer: string | null; status: string; line: string | null; wants_document: number; round: number; files: string[] }[];
  references: { id: string; name: string; relation: string; organisation: string; email: string; phone: string; line: string | null }[];
  lines: { id: string; title: string; organisation: string; period: string }[];
}

export async function sealPortal(db: Db, token: string): Promise<SealPortal | null> {
  if (!token || token.length > 80) return null;
  const hash = await sha256(token);
  const k = await db.prepare("SELECT o.id, o.status, COALESCE(u.name, u.email) AS name FROM seal_links l JOIN seal_orders o ON o.id = l.order_id JOIN users u ON u.id = o.user_id WHERE l.token_hash = ? AND l.expires_at > ?")
    .bind(hash, now()).first<{ id: string; status: OrderStatus; name: string }>();
  if (!k) return null;
  const [qs, refs, lines] = await Promise.all([
    db.prepare(`SELECT q.id, q.question, q.answer, q.status, l.title AS line, q.wants_document, q.round, (SELECT group_concat(f.filename, char(31)) FROM seal_files f WHERE f.question_id = q.id) AS files
      FROM seal_questions q LEFT JOIN seal_lines l ON l.id = q.line_id WHERE q.order_id = ? AND q.status IN ('sent','answered') ORDER BY q.round, q.sent_at, q.created_at`).bind(k.id).all<Omit<SealPortal["questions"][number], "files"> & { files: string | null }>(),
    db.prepare("SELECT r.id, r.name, r.relation, r.organisation, r.email, r.phone, l.title AS line FROM seal_references r LEFT JOIN seal_lines l ON l.id = r.line_id WHERE r.order_id = ? ORDER BY r.created_at").bind(k.id).all<SealPortal["references"][number]>(),
    db.prepare("SELECT id, title, organisation, period FROM seal_lines WHERE order_id = ? ORDER BY position").bind(k.id).all<SealPortal["lines"][number]>(),
  ]);
  await db.prepare("UPDATE seal_links SET last_used_at = ? WHERE token_hash = ?").bind(now(), hash).run();
  return { token, orderId: k.id, status: k.status, name: k.name, questions: qs.results.map((q) => ({ ...q, files: q.files ? q.files.split("\x1f") : [] })), references: refs.results, lines: lines.results };
}

const closed = (p: SealPortal) => p.status === "issued" || p.status === "revoked";

export async function answerSealQuestion(db: Db, files: Files | null, p: SealPortal, id: string, answer: string, doc?: EvidenceUpload) {
  if (closed(p)) return { error: "This case is finished." };
  const a = answer.trim().slice(0, 4000);
  const q = p.questions.find((x) => x.id === id);
  if (!q) return { error: "This question is no longer open." };
  if (!a && !doc && !q.answer) return { error: "Write your answer or add a document first." };
  const t = now();
  const stmts: Stmt[] = [];
  if (doc && files) {
    const st = await storeEvidence(files, `seal/${p.orderId}/answers`, doc);
    if ("error" in st) return st;
    stmts.push(db.prepare("INSERT INTO seal_files (id, order_id, question_id, storage_key, filename, mime_type, size_bytes, text_content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(newId("sfl"), p.orderId, id, st.key, st.filename, st.mime, st.size, st.text, t));
  }
  const text = a ? (q.answer && q.status === "answered" ? `${q.answer}\n\n${a}` : a) : q.answer ?? "";
  await db.batch([
    db.prepare("UPDATE seal_questions SET answer = ?, status = 'answered', answered_at = ? WHERE id = ? AND order_id = ?").bind(text, t, id, p.orderId),
    ...stmts,
    auditStmt(db, { action: "seal_question_answered", entity: "seal_order", entityId: p.orderId, detail: { question: id, document: !!doc } }),
  ]);
  await maybeResume(db, p.orderId);
  return { ok: true as const };
}

export interface ReferenceInput { name: string; relation: string; organisation: string; email: string; phone: string; lineId?: string }
export async function addReference(db: Db, p: SealPortal, r: ReferenceInput) {
  if (closed(p)) return { error: "This case is finished." };
  const name = r.name.trim(), email = r.email.trim().toLowerCase(), phone = r.phone.trim();
  if (name.length < 2 || name.length > 120) return { error: "Enter the person's name." };
  if (!email && !phone) return { error: "Enter an email address or a phone number, so we can reach them." };
  if (email && !isEmail(email)) return { error: "Check the email address." };
  if (phone && !/^[+\d][\d\s()-]{5,24}$/.test(phone)) return { error: "Check the phone number." };
  if (p.references.length >= 20) return { error: "You can add up to 20 references." };
  if (p.references.some((x) => x.name.toLowerCase() === name.toLowerCase() && x.email === email && x.phone === phone)) return { error: "You have already added this person." };
  const line = r.lineId ? p.lines.find((l) => l.id === r.lineId) : undefined;
  await db.batch([
    db.prepare("INSERT INTO seal_references (id, order_id, line_id, name, relation, organisation, email, phone, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(newId("srf"), p.orderId, line?.id ?? null, name, r.relation.trim().slice(0, 120), r.organisation.trim().slice(0, 160), email, phone, now()),
    auditStmt(db, { action: "seal_reference_added", entity: "seal_order", entityId: p.orderId }),
  ]);
  return { ok: true as const };
}

export async function removeReference(db: Db, p: SealPortal, id: string) {
  if (closed(p)) return { error: "This case is finished." };
  await db.prepare("DELETE FROM seal_references WHERE id = ? AND order_id = ?").bind(id, p.orderId).run();
  return { ok: true as const };
}

/**
 * PulsAnalys profiles, a paid option for every workspace (Three Eyes' own included).
 * PulsAnalys sets the prices; a Three Eyes super admin enters them. An order is logged,
 * PulsAnalys is told by email, and the result arrives as a PDF on the candidate or the job.
 * No API: decided 2026-12-02 (Q29).
 */
import { type Db, newId, now } from "../db";
import type { Files } from "../files";
import { type Scope, ensure, canManageJobs, canManagePeople } from "../scope";
import type { StaffScope } from "./seal";
import { auditStmt } from "./audit";
import { canAccessCandidate, canAccessJob } from "./access";
import { safeName } from "./documents";

export type Product = "person" | "recruitment";
export const PRODUCTS: Record<Product, { name: string; text: string; on: "candidate" | "job" }> = {
  person: {
    name: "Person profile",
    text: "The candidate answers a PulsAnalys questionnaire. The profile shows their strengths and how they tend to act and adapt at work, and can be compared with the role's recruitment profile.",
    on: "candidate",
  },
  recruitment: {
    name: "Recruitment profile",
    text: "The people who will work with the new hire describe the role. PulsAnalys combines their answers into one requirement profile, which candidates' person profiles are compared with.",
    on: "job",
  },
};
export const isProduct = (p: string): p is Product => p === "person" || p === "recruitment";
const MAX_PDF = 10 * 1024 * 1024;

export interface Price { product: Product; amount_minor: number | null; currency: string; updated_at: string | null }
export interface Order {
  id: string; product: Product; candidate_id: string | null; job_id: string | null; subject: string; note: string;
  status: "ordered" | "delivered" | "cancelled"; amount_minor: number; currency: string; ordered_at: string; orderer: string | null;
  result_filename: string | null; result_size: number | null; delivered_at: string | null; cancelled_at: string | null; billed_at: string | null;
}

export const money = (minor: number | null, currency: string) =>
  minor === null ? "Price not set" : `${currency} ${(minor / 100).toLocaleString("en-GB", { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export async function prices(db: Db) {
  const r = await db.prepare("SELECT product, amount_minor, currency, updated_at FROM pulsanalys_prices ORDER BY product").all<Price>();
  return Object.fromEntries(r.results.map((p) => [p.product, p])) as Record<Product, Price>;
}
export async function contact(db: Db) {
  return (await db.prepare("SELECT value FROM platform_config WHERE key = 'pulsanalys_contact'").first<{ value: string }>())?.value ?? "";
}
/** Offered only once PulsAnalys has set at least one price and there is an address to send orders to. */
export async function offer(db: Db) {
  const [p, c] = await Promise.all([prices(db), contact(db)]);
  return { prices: p, contact: c, open: !!c && Object.values(p).some((x) => x.amount_minor !== null) };
}
export async function companyOn(db: Db, companyId: string) {
  return !!(await db.prepare("SELECT pulsanalys FROM company_settings WHERE company_id = ?").bind(companyId).first<{ pulsanalys: number }>())?.pulsanalys;
}

/** Super admin: the prices PulsAnalys has set, and where orders go. */
export async function savePrices(db: Db, st: StaffScope, input: { contact: string; currency: string; person: string; recruitment: string }) {
  ensure(st.role === "super_admin");
  const errors: Record<string, string> = {};
  const email = input.contact.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.contact = "Enter an email address.";
  const currency = input.currency.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) errors.currency = "Use a three-letter currency code, such as SEK or EUR.";
  const amount = (v: string, k: string) => {
    const t = v.trim().replace(/\s/g, "").replace(",", ".");
    if (!t) return null;
    const n = Number(t);
    if (!Number.isFinite(n) || n < 0 || n > 1_000_000) { errors[k] = "Enter an amount, or leave it empty to stop offering this profile."; return null; }
    return Math.round(n * 100);
  };
  const person = amount(input.person, "person"), recruitment = amount(input.recruitment, "recruitment");
  if (Object.keys(errors).length) return { errors };
  const t = now();
  const before = await prices(db);
  await db.batch([
    db.prepare("INSERT INTO platform_config (key, value, updated_at) VALUES ('pulsanalys_contact', ?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(email, t),
    ...([["person", person], ["recruitment", recruitment]] as const).map(([p, a]) =>
      db.prepare("UPDATE pulsanalys_prices SET amount_minor = ?, currency = ?, updated_by = ?, updated_at = ? WHERE product = ?").bind(a, currency, st.userId, t, p)),
    auditStmt(db, { actor: st.userId, action: "pulsanalys_prices_changed", entity: "platform", detail: { contact: email, currency, person, recruitment, before: { person: before.person?.amount_minor, recruitment: before.recruitment?.amount_minor } } }),
  ]);
  return { ok: true as const };
}

/** Company admin: offer PulsAnalys profiles to the team. */
export async function setCompanyOn(db: Db, s: Scope, on: boolean) {
  ensure(canManagePeople(s));
  const t = now();
  await db.batch([
    db.prepare("INSERT INTO company_settings (company_id, pulsanalys, updated_by, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (company_id) DO UPDATE SET pulsanalys = excluded.pulsanalys, updated_by = excluded.updated_by, updated_at = excluded.updated_at")
      .bind(s.companyId, on ? 1 : 0, s.userId, t),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "pulsanalys_option_changed", entity: "company", entityId: s.companyId, detail: { on } }),
  ]);
}

export async function placeOrder(db: Db, s: Scope, input: { product: string; candidateId?: string; jobId?: string; note?: string; confirm?: boolean }) {
  ensure(canManageJobs(s));
  if (!isProduct(input.product)) return { error: "Choose a profile." };
  if (!(await companyOn(db, s.companyId))) return { error: "PulsAnalys profiles are off for your company. An admin can turn them on in Settings." };
  const o = await offer(db);
  const price = o.prices[input.product];
  if (!o.open || price?.amount_minor === null || price === undefined) return { error: "PulsAnalys has not set a price for this profile yet." };
  if (!input.confirm) return { error: `Tick the box to confirm the order of ${money(price.amount_minor, price.currency)}.` };
  const note = (input.note ?? "").trim().slice(0, 1000);
  const company = await db.prepare("SELECT name FROM companies WHERE id = ?").bind(s.companyId).first<{ name: string }>();
  const orderer = await db.prepare("SELECT name, email FROM users WHERE id = ?").bind(s.userId).first<{ name: string; email: string }>();
  let subject = "", lines: string[] = [];
  let candidateId: string | null = null, jobId: string | null = null;
  if (PRODUCTS[input.product].on === "candidate") {
    if (!input.candidateId || !(await canAccessCandidate(db, s, input.candidateId))) return { error: "Candidate not found." };
    const c = await db.prepare("SELECT name, email FROM candidates WHERE id = ? AND company_id = ?").bind(input.candidateId, s.companyId).first<{ name: string; email: string }>();
    candidateId = input.candidateId; subject = c!.name;
    lines = [`Candidate: ${c!.name} <${c!.email}>`];
  } else {
    if (!input.jobId || !(await canAccessJob(db, s, input.jobId))) return { error: "Job not found." };
    const j = await db.prepare("SELECT title, location FROM jobs WHERE id = ? AND company_id = ?").bind(input.jobId, s.companyId).first<{ title: string; location: string }>();
    jobId = input.jobId; subject = j!.title;
    lines = [`Role: ${j!.title}${j!.location ? `, ${j!.location}` : ""}`];
  }
  const open = await db.prepare("SELECT 1 AS x FROM pulsanalys_orders WHERE company_id = ? AND product = ? AND status = 'ordered' AND (candidate_id = ? OR job_id = ?)").bind(s.companyId, input.product, candidateId, jobId).first();
  if (open) return { error: "A profile like this is already on order." };
  const id = newId("pao"), t = now();
  const body = [
    `${company?.name} has ordered a PulsAnalys ${PRODUCTS[input.product].name.toLowerCase()} through Three Eyes.`,
    "",
    ...lines,
    `Ordered by: ${orderer?.name || orderer?.email} <${orderer?.email}>`,
    `Price: ${money(price.amount_minor, price.currency)}`,
    `Order: ${id}`,
    ...(note ? ["", "Note from the company:", note] : []),
    "",
    "Please contact the company directly to set the profile up. When it is ready, send the PDF to the person who ordered it, or to Three Eyes, to add to the order.",
  ].join("\n");
  await db.batch([
    db.prepare("INSERT INTO pulsanalys_orders (id, company_id, product, candidate_id, job_id, subject, note, amount_minor, currency, ordered_by, ordered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, s.companyId, input.product, candidateId, jobId, subject, note, price.amount_minor, price.currency, s.userId, t),
    db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(newId("eml"), o.contact, `New order: ${PRODUCTS[input.product].name}, ${company?.name}`, body, t),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "pulsanalys_ordered", entity: candidateId ? "candidate" : "job", entityId: candidateId ?? jobId, detail: { order: id, product: input.product, amount_minor: price.amount_minor, currency: price.currency } }),
  ]);
  return { id };
}

const ORDER_COLS = `o.id, o.product, o.candidate_id, o.job_id, o.subject, o.note, o.status, o.amount_minor, o.currency, o.ordered_at,
  o.result_filename, o.result_size, o.delivered_at, o.cancelled_at, o.billed_at, COALESCE(NULLIF(u.name, ''), u.email) AS orderer`;

export async function ordersFor(db: Db, s: Scope, on: { candidateId?: string; jobId?: string }) {
  if (on.candidateId && !(await canAccessCandidate(db, s, on.candidateId))) return [];
  if (on.jobId && !(await canAccessJob(db, s, on.jobId))) return [];
  const r = await db.prepare(`SELECT ${ORDER_COLS} FROM pulsanalys_orders o LEFT JOIN users u ON u.id = o.ordered_by WHERE o.company_id = ? AND ${on.candidateId ? "o.candidate_id" : "o.job_id"} = ? ORDER BY o.ordered_at DESC`)
    .bind(s.companyId, on.candidateId ?? on.jobId).all<Order>();
  return r.results;
}
/** Every order, for Three Eyes to invoice and to add results PulsAnalys sends in. */
export async function allOrders(db: Db, st: StaffScope) {
  ensure(st.role === "super_admin");
  const r = await db.prepare(`SELECT ${ORDER_COLS}, o.company_id, c.name AS company FROM pulsanalys_orders o JOIN companies c ON c.id = o.company_id LEFT JOIN users u ON u.id = o.ordered_by ORDER BY o.ordered_at DESC LIMIT 500`).all<Order & { company_id: string; company: string }>();
  return r.results;
}

async function orderRow(db: Db, id: string) {
  return db.prepare("SELECT id, company_id, candidate_id, job_id, status, result_key FROM pulsanalys_orders WHERE id = ?").bind(id).first<{ id: string; company_id: string; candidate_id: string | null; job_id: string | null; status: string; result_key: string | null }>();
}
async function companyMaySee(db: Db, s: Scope, o: { company_id: string; candidate_id: string | null; job_id: string | null }) {
  if (o.company_id !== s.companyId) return false;
  if (o.candidate_id) return canAccessCandidate(db, s, o.candidate_id);
  if (o.job_id) return canAccessJob(db, s, o.job_id);
  return false;
}

/** Adds the PDF PulsAnalys delivered. Someone in the company, or a Three Eyes super admin, can add it. */
export async function deliver(db: Db, files: Files, who: { scope?: Scope; staff?: StaffScope }, orderId: string, f: { name: string; bytes: Uint8Array }) {
  const o = await orderRow(db, orderId);
  if (!o) return { error: "Order not found." };
  if (who.scope) { ensure(canManageJobs(who.scope)); if (!(await companyMaySee(db, who.scope, o))) return { error: "Order not found." }; }
  else ensure(who.staff?.role === "super_admin");
  if (o.status === "cancelled") return { error: "This order was cancelled." };
  if (!f.bytes.byteLength) return { error: "Choose the PDF to add." };
  if (f.bytes.byteLength > MAX_PDF) return { error: "The file is larger than 10 MB." };
  if (![0x25, 0x50, 0x44, 0x46].every((b, i) => f.bytes[i] === b)) return { error: "Add the result as a PDF." };
  const key = `companies/${o.company_id}/pulsanalys/${o.id}/${newId("doc")}`;
  await files.put(key, f.bytes, { httpMetadata: { contentType: "application/pdf" } });
  const actor = who.scope?.userId ?? who.staff!.userId, t = now();
  await db.batch([
    db.prepare("UPDATE pulsanalys_orders SET status = 'delivered', result_key = ?, result_filename = ?, result_size = ?, delivered_by = ?, delivered_at = ? WHERE id = ?")
      .bind(key, safeName(f.name), f.bytes.byteLength, actor, t, o.id),
    auditStmt(db, { actor, companyId: o.company_id, action: "pulsanalys_delivered", entity: o.candidate_id ? "candidate" : "job", entityId: o.candidate_id ?? o.job_id, detail: { order: o.id, replaced: !!o.result_key } }),
  ]);
  if (o.result_key) await files.delete(o.result_key);
  return { ok: true as const };
}

export async function cancel(db: Db, s: Scope, orderId: string) {
  ensure(canManageJobs(s));
  const o = await orderRow(db, orderId);
  if (!o || !(await companyMaySee(db, s, o)) || o.status !== "ordered") return { error: "Only an order that hasn't been delivered can be cancelled." };
  const company = await db.prepare("SELECT name FROM companies WHERE id = ?").bind(s.companyId).first<{ name: string }>();
  const to = await contact(db), t = now();
  await db.batch([
    db.prepare("UPDATE pulsanalys_orders SET status = 'cancelled', cancelled_at = ? WHERE id = ?").bind(t, o.id),
    ...(to ? [db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), to, `Order cancelled: ${company?.name}`, `${company?.name} cancelled order ${o.id}. Please don't start it. If work has already started, reply to agree the cost with them.`, t)] : []),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "pulsanalys_cancelled", entity: o.candidate_id ? "candidate" : "job", entityId: o.candidate_id ?? o.job_id, detail: { order: o.id } }),
  ]);
  return { ok: true as const };
}

export async function markBilled(db: Db, st: StaffScope, orderId: string) {
  ensure(st.role === "super_admin");
  await db.batch([
    db.prepare("UPDATE pulsanalys_orders SET billed_at = ? WHERE id = ? AND billed_at IS NULL AND status = 'delivered'").bind(now(), orderId),
    auditStmt(db, { actor: st.userId, action: "pulsanalys_billed", entity: "pulsanalys_order", entityId: orderId }),
  ]);
}

/** Opens a result PDF. Every opening is logged. */
export async function openResult(db: Db, files: Files, who: { scope?: Scope; staff?: StaffScope }, orderId: string) {
  const o = await db.prepare("SELECT id, company_id, candidate_id, job_id, result_key, result_filename FROM pulsanalys_orders WHERE id = ?").bind(orderId).first<{ id: string; company_id: string; candidate_id: string | null; job_id: string | null; result_key: string | null; result_filename: string }>();
  if (!o?.result_key) return null;
  if (who.scope ? !(await companyMaySee(db, who.scope, o)) : who.staff?.role !== "super_admin") return null;
  const obj = await files.get(o.result_key);
  if (!obj) return null;
  await auditStmt(db, { actor: who.scope?.userId ?? who.staff!.userId, companyId: o.company_id, action: "pulsanalys_opened", entity: o.candidate_id ? "candidate" : "job", entityId: o.candidate_id ?? o.job_id, detail: { order: o.id } }).run();
  return { filename: o.result_filename, body: obj.body, size: obj.size };
}

/** For deletion: results go, the order stays for billing without the person's name. */
export async function forgetCandidateStmts(db: Db, files: Files, companyId: string, candidateId: string) {
  const r = await db.prepare("SELECT result_key FROM pulsanalys_orders WHERE company_id = ? AND candidate_id = ? AND result_key IS NOT NULL").bind(companyId, candidateId).all<{ result_key: string }>();
  for (const x of r.results) await files.delete(x.result_key);
  return [db.prepare("UPDATE pulsanalys_orders SET candidate_id = NULL, subject = 'Deleted candidate', note = '', result_key = NULL, result_filename = NULL WHERE company_id = ? AND candidate_id = ?").bind(companyId, candidateId)];
}

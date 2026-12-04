/**
 * CV intake: bulk upload to a job, upload to the CV bank, and an email address per job.
 * Every CV lands in cv_intake first. A person reviews what was read and confirms it, and only
 * then does it become a candidate. Text is extracted in the browser; the server never parses
 * PDF or Word files, which keeps each request inside the Workers CPU limit.
 */
import { type Db, type Stmt, newId, now } from "../db";
import { randomToken } from "../crypto";
import type { Files } from "../files";
import { type Scope, canManageJobs, ensure } from "../scope";
import { auditStmt } from "./audit";
import { canAccessJob } from "./access";
import { sniffCv, safeName, MAX_CV_BYTES } from "./documents";
import { getSettings } from "./settings";
import { addTagStmts, parseTags, touchStmt } from "./bank";
import { reindexStmts } from "./search";
import { type ParsedCv, cleanText, readWithPatterns, mergeParsed, emptyParsed } from "../cv-parse";
import type { AiConfig, AiReader } from "../ai";

export type Channel = "bulk" | "bank" | "email";
export const MAX_BATCH = 200;
export const MAX_EMAIL_BYTES = 15 * 1024 * 1024;

export interface IntakeItem {
  id: string; batch_id: string; job_id: string | null; channel: Channel; filename: string; mime_type: string; size_bytes: number;
  status: "pending" | "confirmed" | "discarded" | "failed"; error: string | null; candidate_id: string | null; sender: string | null; created_at: string;
  parsed: ParsedCv; duplicate: { id: string; name: string } | null;
}

async function channelAllowed(db: Db, s: Scope, channel: Channel, jobId: string | null) {
  const set = await getSettings(db, s.companyId);
  if (channel === "bulk" && !set.intake_bulk) return "Bulk upload is turned off for your company.";
  if (channel === "bank" && !set.intake_bank) return "The CV bank is turned off for your company.";
  if (channel === "bulk" && !jobId) return "Choose a job for these CVs.";
  if (jobId && !(await canAccessJob(db, s, jobId))) return "Job not found.";
  return null;
}

export interface IntakeUpload { batchId: string; jobId: string | null; channel: "bulk" | "bank"; name: string; bytes: Uint8Array; text: string }

/** Stores one uploaded CV and reads it. Called once per file, so a batch of 200 is 200 short requests. */
export async function addToIntake(db: Db, files: Files, s: Scope, u: IntakeUpload, ai: { cfg: AiConfig | null; read: AiReader }) {
  ensure(canManageJobs(s));
  if (!/^[A-Za-z0-9_-]{8,40}$/.test(u.batchId)) return { error: "Start the upload again." };
  const blocked = await channelAllowed(db, s, u.channel, u.jobId);
  if (blocked) return { error: blocked };
  const inBatch = await db.prepare("SELECT COUNT(*) AS n FROM cv_intake WHERE company_id = ? AND batch_id = ?").bind(s.companyId, u.batchId).first<{ n: number }>();
  if (Number(inBatch?.n ?? 0) >= MAX_BATCH) return { error: `Upload up to ${MAX_BATCH} CVs at a time.` };
  if (u.bytes.byteLength === 0) return { error: "This file is empty." };
  if (u.bytes.byteLength > MAX_CV_BYTES) return { error: "The file is larger than 10 MB." };
  const mime = sniffCv(u.bytes);
  if (!mime) return { error: "Only PDF and Word (.docx) files can be read." };

  const id = newId("cvi");
  const key = `companies/${s.companyId}/intake/${id}`;
  await files.put(key, u.bytes, { httpMetadata: { contentType: mime } });
  const filename = safeName(u.name);
  const text = cleanText(u.text);
  const parsed = await readCv(text, filename, ai);
  await db.batch([
    db.prepare(
      `INSERT INTO cv_intake (id, company_id, batch_id, job_id, channel, uploaded_by, storage_key, filename, mime_type, size_bytes, text_content, parsed, status, error, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
    ).bind(id, s.companyId, u.batchId, u.jobId, u.channel, s.userId, key, filename, mime, u.bytes.byteLength, text, JSON.stringify(parsed.cv), parsed.warning, now()),
  ]);
  return { id, parsed: parsed.cv, warning: parsed.warning };
}

/** Patterns always; the company's own AI on top when they set one up. AI failure never blocks intake. */
async function readCv(text: string, filename: string, ai: { cfg: AiConfig | null; read: AiReader }) {
  const base = text ? readWithPatterns(text, filename) : { ...emptyParsed(), ...readWithPatterns("", filename) };
  let warning: string | null = text ? null : "No text could be read from this file. It may be a scanned image. Fill in the details by hand.";
  if (!text || !ai.cfg) return { cv: base, warning };
  try {
    return { cv: mergeParsed(base, await ai.read(ai.cfg, text), ai.cfg.provider), warning };
  } catch (e) {
    warning = `AI reading failed, so only contact details were read. (${String((e as Error).message ?? e).slice(0, 160)})`;
    return { cv: base, warning };
  }
}

const ITEM_COLS = "id, batch_id, job_id, channel, filename, mime_type, size_bytes, status, error, candidate_id, sender, created_at, parsed";
type ItemRow = Omit<IntakeItem, "parsed" | "duplicate"> & { parsed: string };

async function withDuplicates(db: Db, companyId: string, rows: ItemRow[]): Promise<IntakeItem[]> {
  const out: IntakeItem[] = [];
  for (const r of rows) {
    let parsed: ParsedCv;
    try { parsed = { ...emptyParsed(), ...JSON.parse(r.parsed) }; } catch { parsed = emptyParsed(); }
    const duplicate = parsed.email
      ? await db.prepare("SELECT id, name FROM candidates WHERE company_id = ? AND email = ?").bind(companyId, parsed.email).first<{ id: string; name: string }>()
      : null;
    out.push({ ...r, parsed, duplicate });
  }
  return out;
}

export async function getBatch(db: Db, s: Scope, batchId: string) {
  ensure(canManageJobs(s));
  const r = await db.prepare(`SELECT ${ITEM_COLS} FROM cv_intake WHERE company_id = ? AND batch_id = ? ORDER BY created_at`).bind(s.companyId, batchId).all<ItemRow>();
  const items = r.results;
  if (items[0]?.job_id && !(await canAccessJob(db, s, items[0].job_id))) return [];
  return withDuplicates(db, s.companyId, items);
}

/** Everything still waiting for review, grouped by batch, for the intake inbox. */
export async function pendingBatches(db: Db, s: Scope) {
  ensure(canManageJobs(s));
  const r = await db
    .prepare(
      `SELECT i.batch_id, i.channel, i.job_id, j.title AS job_title, COUNT(*) AS n, MIN(i.created_at) AS first_at, MAX(i.created_at) AS last_at,
              SUM(CASE WHEN i.mime_type = 'message/rfc822' THEN 1 ELSE 0 END) AS unopened
       FROM cv_intake i LEFT JOIN jobs j ON j.id = i.job_id AND j.company_id = i.company_id
       WHERE i.company_id = ? AND i.status = 'pending'
       GROUP BY i.batch_id, i.channel, i.job_id, j.title ORDER BY last_at DESC`,
    )
    .bind(s.companyId)
    .all<{ batch_id: string; channel: Channel; job_id: string | null; job_title: string | null; n: number; first_at: string; last_at: string; unopened: number }>();
  const out = [];
  for (const b of r.results) if (!b.job_id || (await canAccessJob(db, s, b.job_id))) out.push(b);
  return out;
}

export interface ConfirmEdit { id: string; include: boolean; name: string; email: string; phone: string; headline: string; location: string; tags: string }

/**
 * Turns reviewed intake items into candidates. Someone with the same email at this company is
 * updated rather than duplicated. Each new person from a bulk or bank upload is sent the
 * privacy notice (GDPR Art. 14), because their data did not come from them.
 */
export async function confirmBatch(db: Db, s: Scope, batchId: string, edits: ConfirmEdit[], files: Files, companyName: string) {
  ensure(canManageJobs(s));
  const items = await getBatch(db, s, batchId);
  const byId = new Map(items.filter((i) => i.status === "pending" && i.mime_type !== "message/rfc822").map((i) => [i.id, i]));
  const settings = await getSettings(db, s.companyId);
  const errors: Record<string, string> = {};
  let created = 0, updated = 0, discarded = 0;
  for (const e of edits) {
    const item = byId.get(e.id);
    if (!item) continue;
    if (!e.include) {
      await files.delete((await db.prepare("SELECT storage_key FROM cv_intake WHERE id = ?").bind(item.id).first<{ storage_key: string }>())!.storage_key);
      await db.prepare("UPDATE cv_intake SET status = 'discarded', text_content = '' WHERE id = ? AND company_id = ?").bind(item.id, s.companyId).run();
      discarded++;
      continue;
    }
    const email = e.email.trim().toLowerCase();
    if (e.name.trim().length < 2) { errors[e.id] = "Enter the candidate's name."; continue; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errors[e.id] = "Enter a valid email address."; continue; }
    const r = await confirmOne(db, s, item, { ...e, email }, settings.retention_months, companyName);
    if ("error" in r) errors[e.id] = r.error ?? "Couldn't save.";
    else if (r.created) created++;
    else updated++;
  }
  return { created, updated, discarded, errors };
}

async function confirmOne(db: Db, s: Scope, item: IntakeItem, e: ConfirmEdit, retentionMonths: number, companyName: string) {
  const row = await db.prepare("SELECT storage_key, text_content FROM cv_intake WHERE id = ? AND company_id = ?").bind(item.id, s.companyId).first<{ storage_key: string; text_content: string }>();
  if (!row) return { error: "Not found." };
  const t = now();
  const source = item.channel === "bulk" ? "bulk_upload" : item.channel === "bank" ? "cv_bank" : "email";
  const existing = await db.prepare("SELECT id, notice_sent_at FROM candidates WHERE company_id = ? AND email = ?").bind(s.companyId, e.email).first<{ id: string; notice_sent_at: string | null }>();
  const candId = existing?.id ?? newId("cnd");
  const links = item.parsed.links.join("\n");
  const stmts: Stmt[] = [];
  if (existing) {
    stmts.push(
      db.prepare(
        `UPDATE candidates SET name = ?, phone = COALESCE(NULLIF(?, ''), phone), headline = COALESCE(NULLIF(?, ''), headline), location = COALESCE(NULLIF(?, ''), location),
           links = CASE WHEN ? <> '' THEN ? ELSE links END, last_activity_at = ? WHERE id = ? AND company_id = ?`,
      ).bind(e.name.trim(), e.phone.trim(), e.headline.trim(), e.location.trim(), links, links, t, candId, s.companyId),
    );
  } else {
    stmts.push(
      db.prepare("INSERT INTO candidates (id, company_id, name, email, phone, headline, location, source, links, last_activity_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(candId, s.companyId, e.name.trim(), e.email, e.phone.trim() || null, e.headline.trim(), e.location.trim(), source, links, t, t),
    );
  }
  const docId = newId("doc");
  stmts.push(
    db.prepare("INSERT INTO cv_documents (id, company_id, candidate_id, storage_key, filename, mime_type, size_bytes, text_content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(docId, s.companyId, candId, row.storage_key, item.filename, item.mime_type, item.size_bytes, row.text_content, t),
  );
  // Lines read by AI, only for a new candidate or one with no lines yet, so nothing checked is overwritten.
  const hasLines = existing ? await db.prepare("SELECT 1 AS x FROM cv_lines WHERE candidate_id = ? AND company_id = ? LIMIT 1").bind(candId, s.companyId).first() : null;
  if (!hasLines) item.parsed.lines.forEach((l, i) =>
    stmts.push(db.prepare("INSERT INTO cv_lines (id, company_id, candidate_id, kind, title, organisation, period, source_text, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?)")
      .bind(newId("ln"), s.companyId, candId, l.kind, l.title, l.organisation, l.period, i, t)));
  if (item.job_id) {
    const onJob = existing ? await db.prepare("SELECT 1 AS x FROM applications WHERE job_id = ? AND candidate_id = ?").bind(item.job_id, candId).first() : null;
    if (!onJob) stmts.push(
      db.prepare("INSERT INTO applications (id, company_id, job_id, candidate_id, stage, stage_changed_at, source, created_at) VALUES (?, ?, ?, ?, 'applied', ?, ?, ?)").bind(newId("app"), s.companyId, item.job_id, candId, t, source, t),
    );
  }
  stmts.push(...addTagStmts(db, s.companyId, candId, parseTags(e.tags)));
  stmts.push(db.prepare("UPDATE cv_intake SET status = 'confirmed', candidate_id = ?, text_content = '' WHERE id = ? AND company_id = ?").bind(candId, item.id, s.companyId));
  if (!existing?.notice_sent_at) {
    stmts.push(
      db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), e.email, ...privacyNotice(companyName, e.name.trim(), item.channel, retentionMonths), t),
      db.prepare("UPDATE candidates SET notice_sent_at = ? WHERE id = ? AND company_id = ?").bind(t, candId, s.companyId),
    );
  }
  stmts.push(...reindexStmts(db, s.companyId, candId));
  stmts.push(auditStmt(db, { actor: s.userId, companyId: s.companyId, action: existing ? "intake_merged" : "intake_created", entity: "candidate", entityId: candId, detail: { intake: item.id, channel: item.channel, job: item.job_id } }));
  await db.batch(stmts);
  return { created: !existing };
}

/**
 * The notice sent to a person whose CV was added. Art. 14 when it came from someone else
 * (a bulk or bank upload), Art. 13 when they emailed it in themselves.
 * [LAWYER] Wording to be approved. [REAL DATA NEEDED] Native-language versions for all nine
 * languages, by the copywriters; English is the interim text.
 */
export function privacyNotice(companyName: string, name: string, channel: Channel, retentionMonths: number): [string, string] {
  const first = name.split(" ")[0] || name;
  const how = channel === "email"
    ? "You sent us your CV by email."
    : "Your CV was added by our recruitment team. It came from a source such as an earlier application, a referral or a professional network.";
  return [
    `${companyName} has your CV`,
    `Hello ${first},

${companyName} has saved your CV so we can consider you for current and future roles. ${how}

What we keep: the contact details and work history in your CV, and our notes on your applications.
Why: to assess you for roles that fit, based on our legitimate interest in recruiting. [LAWYER]
How long: ${retentionMonths} months after our last contact with you, unless you are hired or ask us to delete it sooner.
Who sees it: only the people at ${companyName} who work on recruitment. Three Eyes hosts the platform for us in the EU.

You can ask to see, correct or delete your data at any time by replying to the recruiter who contacted you, or by writing to ${companyName}. You can also complain to your national data protection authority.

${companyName}
Sent through Three Eyes`,
  ];
}

/* ----------------------------------------------------------------- Intake email per job --- */

const CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
export function newIntakeCode() {
  const b = crypto.getRandomValues(new Uint8Array(8));
  return [...b].map((x) => CODE_ALPHABET[x % CODE_ALPHABET.length]).join("");
}
export const intakeAddress = (code: string, domain = "threeeyes.work") => `apply+${code}@${domain}`;

export async function enableJobEmail(db: Db, s: Scope, jobId: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { error: "Job not found." };
  if (!(await getSettings(db, s.companyId)).intake_email) return { error: "Intake email is turned off for your company." };
  const code = newIntakeCode();
  await db.batch([
    db.prepare("UPDATE jobs SET intake_code = ? WHERE id = ? AND company_id = ? AND intake_code IS NULL").bind(code, jobId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "intake_email_on", entity: "job", entityId: jobId }),
  ]);
  return { ok: true };
}
export async function disableJobEmail(db: Db, s: Scope, jobId: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { error: "Job not found." };
  await db.batch([
    db.prepare("UPDATE jobs SET intake_code = NULL WHERE id = ? AND company_id = ?").bind(jobId, s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "intake_email_off", entity: "job", entityId: jobId }),
  ]);
  return { ok: true };
}

/** The intake code in apply+<code>@domain, or null for any other address. */
export function codeFromAddress(to: string) {
  const m = to.trim().toLowerCase().match(/^apply\+([a-z0-9]{6,16})@/);
  return m ? m[1] : null;
}

export interface InboundEmail { to: string; from: string; subject: string; raw: Uint8Array }

/**
 * Called by the Worker's email handler. Stores the message as it arrived. The browser opens it
 * on the review screen and takes out the CV attachment, so MIME parsing never runs on the server.
 */
export async function receiveEmail(db: Db, files: Files, m: InboundEmail): Promise<{ ok: true; id: string } | { reject: string }> {
  const code = codeFromAddress(m.to);
  if (!code) return { reject: "Unknown address." };
  const job = await db.prepare("SELECT id, company_id, status FROM jobs WHERE intake_code = ?").bind(code).first<{ id: string; company_id: string; status: string }>();
  if (!job) return { reject: "This address is no longer in use." };
  if (job.status === "closed") return { reject: "This job is closed and no longer takes applications." };
  if (!(await getSettings(db, job.company_id)).intake_email) return { reject: "This address is no longer in use." };
  if (m.raw.byteLength > MAX_EMAIL_BYTES) return { reject: "The message is too large. Send the CV as a PDF under 10 MB." };
  const sender = m.from.trim().toLowerCase().slice(0, 200);
  // A simple limit against floods: 20 messages a day from one sender to one job.
  const recent = await db.prepare("SELECT COUNT(*) AS n FROM cv_intake WHERE job_id = ? AND sender = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 day')").bind(job.id, sender).first<{ n: number }>();
  if (Number(recent?.n ?? 0) >= 20) return { reject: "Too many messages. Try again tomorrow." };
  const id = newId("cvi");
  const key = `companies/${job.company_id}/intake/${id}.eml`;
  await files.put(key, m.raw, { httpMetadata: { contentType: "message/rfc822" } });
  const parsed = { ...emptyParsed(), email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender) ? sender : "" };
  await db.prepare(
    `INSERT INTO cv_intake (id, company_id, batch_id, job_id, channel, uploaded_by, storage_key, filename, mime_type, size_bytes, parsed, status, sender, created_at)
     VALUES (?, ?, ?, ?, 'email', NULL, ?, ?, 'message/rfc822', ?, ?, 'pending', ?, ?)`,
  ).bind(id, job.company_id, `email_${job.id}`, job.id, key, (m.subject || "Email").replace(/[\r\n]+/g, " ").slice(0, 120), m.raw.byteLength, JSON.stringify(parsed), sender, now()).run();
  return { ok: true, id };
}

/** Opens a stored email for the browser to unpack. */
export async function openRawEmail(db: Db, files: Files, s: Scope, id: string) {
  ensure(canManageJobs(s));
  const r = await db.prepare("SELECT storage_key, job_id FROM cv_intake WHERE id = ? AND company_id = ? AND mime_type = 'message/rfc822' AND status = 'pending'").bind(id, s.companyId).first<{ storage_key: string; job_id: string }>();
  if (!r || !(await canAccessJob(db, s, r.job_id))) return null;
  return files.get(r.storage_key);
}

/** Replaces a stored email with the CV the browser found in it, then reads the CV. */
export async function attachFromEmail(db: Db, files: Files, s: Scope, id: string, a: { name: string; bytes: Uint8Array | null; text: string; senderName: string }, ai: { cfg: AiConfig | null; read: AiReader }) {
  ensure(canManageJobs(s));
  const r = await db.prepare("SELECT storage_key, job_id, parsed FROM cv_intake WHERE id = ? AND company_id = ? AND mime_type = 'message/rfc822' AND status = 'pending'").bind(id, s.companyId).first<{ storage_key: string; job_id: string; parsed: string }>();
  if (!r || !(await canAccessJob(db, s, r.job_id))) return { error: "Not found." };
  const fail = async (msg: string) => {
    await db.prepare("UPDATE cv_intake SET status = 'failed', error = ? WHERE id = ? AND company_id = ?").bind(msg, id, s.companyId).run();
    return { error: msg };
  };
  if (!a.bytes || a.bytes.byteLength === 0) return fail("The email had no PDF or Word attachment.");
  if (a.bytes.byteLength > MAX_CV_BYTES) return fail("The attached CV is larger than 10 MB.");
  const mime = sniffCv(a.bytes);
  if (!mime) return fail("The attachment is not a PDF or Word (.docx) file.");
  const key = `companies/${s.companyId}/intake/${id}`;
  await files.put(key, a.bytes, { httpMetadata: { contentType: mime } });
  const text = cleanText(a.text);
  const filename = safeName(a.name);
  const read = await readCv(text, filename, ai);
  const fromEmail = (JSON.parse(r.parsed) as ParsedCv).email;
  const cv = { ...read.cv, email: read.cv.email || fromEmail, name: read.cv.name || a.senderName.trim().slice(0, 120) };
  await db.prepare("UPDATE cv_intake SET storage_key = ?, filename = ?, mime_type = ?, size_bytes = ?, text_content = ?, parsed = ?, error = ? WHERE id = ? AND company_id = ?")
    .bind(key, filename, mime, a.bytes.byteLength, text, JSON.stringify(cv), read.warning, id, s.companyId).run();
  await files.delete(r.storage_key);
  return { ok: true };
}

export const newBatchId = () => randomToken(12).replace(/[^A-Za-z0-9_-]/g, "");
export { touchStmt };

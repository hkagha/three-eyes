/**
 * Career page per company, the questions each job asks, and applications from candidates.
 * Public routes call the functions without a Scope: they find the company by its slug.
 */
import { type Db, type Stmt, newId, now } from "../db";
import type { Files } from "../files";
import { type Scope, ensure, canManageJobs, canManagePeople } from "../scope";
import { auditStmt } from "./audit";
import { canAccessJob } from "./access";
import { reindexStmts } from "./search";
import { sniffCv, safeName, MAX_CV_BYTES } from "./documents";
import { cleanText, readWithPatterns } from "../cv-parse";
import { newLinkStmt, applicationEmail, alreadyAppliedEmail } from "./portal";

/* ------------------------------------------------------------------ Career page settings --- */

export interface Careers {
  on: boolean; slug: string; intro: string; color: string; website: string; hasLogo: boolean; privacyContact: string; bankMode: "ask" | "notify";
}
const SLUG = /^[a-z0-9](?:[a-z0-9-]{1,46}[a-z0-9])$/;
const RESERVED = new Set(["app", "admin", "staff", "api", "careers", "candidate", "three-eyes", "threeeyes", "login", "new"]);
export const slugify = (name: string) =>
  name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\b(ab|oy|as|aps|sp z o o|oü|uab|sia)\b/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "company";

/** The company's career settings. Gives the company a slug the first time, from its name. */
export async function careers(db: Db, companyId: string): Promise<Careers> {
  let r = await db.prepare("SELECT careers_on, careers_slug, careers_intro, careers_color, careers_website, careers_logo_key, privacy_contact, bank_consent_mode FROM company_settings WHERE company_id = ?")
    .bind(companyId).first<{ careers_on: number; careers_slug: string | null; careers_intro: string; careers_color: string; careers_website: string; careers_logo_key: string | null; privacy_contact: string; bank_consent_mode: "ask" | "notify" }>();
  if (!r?.careers_slug) {
    const co = await db.prepare("SELECT name FROM companies WHERE id = ?").bind(companyId).first<{ name: string }>();
    const base = slugify(co?.name ?? "company");
    let slug = RESERVED.has(base) || base.length < 3 ? `${base}-jobs` : base;
    for (let i = 2; await db.prepare("SELECT 1 AS x FROM company_settings WHERE careers_slug = ? AND company_id <> ?").bind(slug, companyId).first(); i++) slug = `${base}-${i}`;
    await db.prepare("INSERT INTO company_settings (company_id, careers_slug, updated_at) VALUES (?, ?, ?) ON CONFLICT (company_id) DO UPDATE SET careers_slug = excluded.careers_slug WHERE careers_slug IS NULL")
      .bind(companyId, slug, now()).run();
    return careers(db, companyId);
  }
  return { on: !!r.careers_on, slug: r.careers_slug, intro: r.careers_intro, color: r.careers_color, website: r.careers_website, hasLogo: !!r.careers_logo_key, privacyContact: r.privacy_contact, bankMode: r.bank_consent_mode };
}

export interface CareersInput { on: boolean; slug: string; intro: string; color: string; website: string; privacyContact: string; bankMode: string; logo?: { bytes: Uint8Array } | null; removeLogo?: boolean }
const LOGO_TYPES: [string, number[]][] = [["image/png", [0x89, 0x50, 0x4e, 0x47]], ["image/jpeg", [0xff, 0xd8, 0xff]], ["image/webp", [0x52, 0x49, 0x46, 0x46]]];

export async function saveCareers(db: Db, files: Files, s: Scope, input: CareersInput) {
  ensure(canManagePeople(s));
  const errors: Record<string, string> = {};
  const slug = input.slug.trim().toLowerCase();
  if (!SLUG.test(slug) || RESERVED.has(slug)) errors.slug = "Use 3 to 48 lowercase letters, numbers and dashes.";
  else if (await db.prepare("SELECT 1 AS x FROM company_settings WHERE careers_slug = ? AND company_id <> ?").bind(slug, s.companyId).first()) errors.slug = "Another company uses this address. Try another.";
  const color = input.color.trim();
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) errors.color = "Use a colour like #1b2a41.";
  else if (contrast(color, "#ffffff") < 4.5) errors.color = "This colour is too light for white text on buttons. Choose a darker one.";
  const website = input.website.trim();
  if (website && !/^https:\/\/[^\s/]+\.[^\s]+$/.test(website)) errors.website = "Enter the full address, starting with https://";
  const contact = input.privacyContact.trim();
  if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) errors.privacyContact = "Enter an email address.";
  if (input.bankMode !== "ask" && input.bankMode !== "notify") errors.bankMode = "Choose how the CV bank works.";
  const intro = input.intro.trim().slice(0, 1500);
  let logoType: string | null = null;
  if (input.logo?.bytes.byteLength) {
    if (input.logo.bytes.byteLength > 512 * 1024) errors.logo = "Use a logo under 500 KB.";
    else logoType = LOGO_TYPES.find(([, m]) => m.every((b, i) => input.logo!.bytes[i] === b))?.[0] ?? null;
    if (!errors.logo && !logoType) errors.logo = "Upload the logo as PNG, JPEG or WebP.";
  }
  if (Object.keys(errors).length) return { errors };
  const before = await careers(db, s.companyId);
  const old = await db.prepare("SELECT careers_logo_key FROM company_settings WHERE company_id = ?").bind(s.companyId).first<{ careers_logo_key: string | null }>();
  let logoKey = old?.careers_logo_key ?? null;
  if (logoType) {
    logoKey = `companies/${s.companyId}/careers/logo-${newId("img")}`;
    await files.put(logoKey, input.logo!.bytes, { httpMetadata: { contentType: logoType } });
  } else if (input.removeLogo) logoKey = null;
  await db.batch([
    db.prepare(`UPDATE company_settings SET careers_on = ?, careers_slug = ?, careers_intro = ?, careers_color = ?, careers_website = ?, careers_logo_key = ?, privacy_contact = ?, bank_consent_mode = ?, updated_by = ?, updated_at = ? WHERE company_id = ?`)
      .bind(input.on ? 1 : 0, slug, intro, color.toLowerCase(), website, logoKey, contact, input.bankMode, s.userId, now(), s.companyId),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "careers_changed", entity: "company", entityId: s.companyId, detail: { on: input.on, slug, slug_before: before.slug, bank_mode: input.bankMode, logo_changed: logoKey !== (old?.careers_logo_key ?? null) } }),
  ]);
  if (old?.careers_logo_key && old.careers_logo_key !== logoKey) await files.delete(old.careers_logo_key);
  return { ok: true as const };
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string) {
  const lum = (h: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/* ------------------------------------------------------------------------- Public pages --- */

export interface PublicCompany { id: string; name: string; country: string; slug: string; intro: string; color: string; website: string; hasLogo: boolean; privacyContact: string; bankMode: "ask" | "notify"; retentionMonths: number }
export async function companyBySlug(db: Db, slug: string): Promise<PublicCompany | null> {
  if (!SLUG.test(slug)) return null;
  const r = await db.prepare(
    `SELECT c.id, c.name, c.country, cs.careers_slug AS slug, cs.careers_intro AS intro, cs.careers_color AS color, cs.careers_website AS website,
            cs.careers_logo_key IS NOT NULL AS hasLogo, cs.privacy_contact AS privacyContact, cs.bank_consent_mode AS bankMode, cs.retention_months AS retentionMonths
     FROM company_settings cs JOIN companies c ON c.id = cs.company_id
     WHERE cs.careers_slug = ? AND cs.careers_on = 1 AND (c.status <> 'expired' OR c.kind = 'internal')`,
  ).bind(slug).first<Omit<PublicCompany, "hasLogo"> & { hasLogo: number }>();
  return r ? { ...r, hasLogo: !!r.hasLogo } : null;
}
export async function logoOf(db: Db, files: Files, slug: string) {
  const r = await db.prepare("SELECT careers_logo_key FROM company_settings WHERE careers_slug = ? AND careers_on = 1").bind(slug).first<{ careers_logo_key: string | null }>();
  return r?.careers_logo_key ? files.get(r.careers_logo_key) : null;
}

const OPEN = "j.status = 'published' AND (j.closes_on IS NULL OR j.closes_on >= date('now'))";
export interface PublicJob { id: string; title: string; location: string; employment_type: string; work_mode: string; description: string; salary_min: number | null; salary_max: number | null; salary_currency: string | null; salary_period: string | null; closes_on: string | null; published_at: string | null }
const JOB_COLS = "j.id, j.title, j.location, j.employment_type, j.work_mode, j.description, j.salary_min, j.salary_max, j.salary_currency, j.salary_period, j.closes_on, j.published_at";
export async function openJobs(db: Db, companyId: string) {
  return (await db.prepare(`SELECT ${JOB_COLS} FROM jobs j WHERE j.company_id = ? AND ${OPEN} ORDER BY j.published_at DESC`).bind(companyId).all<PublicJob>()).results;
}
export async function openJob(db: Db, companyId: string, jobId: string) {
  return db.prepare(`SELECT ${JOB_COLS} FROM jobs j WHERE j.company_id = ? AND j.id = ? AND ${OPEN}`).bind(companyId, jobId).first<PublicJob>();
}

/* ---------------------------------------------------------------------- Job questions --- */

export interface Question { id: string; label: string; kind: "text" | "long" | "yesno" | "choice"; options: string[]; required: boolean; position: number }
export async function questions(db: Db, companyId: string, jobId: string): Promise<Question[]> {
  const r = await db.prepare("SELECT id, label, kind, options, required, position FROM job_questions WHERE company_id = ? AND job_id = ? ORDER BY position, created_at").bind(companyId, jobId).all<Omit<Question, "options" | "required"> & { options: string; required: number }>();
  return r.results.map((q) => ({ ...q, options: JSON.parse(q.options) as string[], required: !!q.required }));
}
export async function addQuestion(db: Db, s: Scope, jobId: string, q: { label: string; kind: string; options: string; required: boolean }) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { error: "Job not found." };
  const label = q.label.trim();
  if (label.length < 3 || label.length > 300) return { error: "Write the question, up to 300 characters." };
  if (!["text", "long", "yesno", "choice"].includes(q.kind)) return { error: "Choose the kind of answer." };
  const options = q.kind === "choice" ? q.options.split(/\n|,/).map((o) => o.trim()).filter(Boolean).slice(0, 12) : [];
  if (q.kind === "choice" && options.length < 2) return { error: "Give at least two choices, one per line." };
  const n = await db.prepare("SELECT COUNT(*) AS n FROM job_questions WHERE company_id = ? AND job_id = ?").bind(s.companyId, jobId).first<{ n: number }>();
  if ((n?.n ?? 0) >= 15) return { error: "A job can ask up to 15 questions." };
  await db.batch([
    db.prepare("INSERT INTO job_questions (id, company_id, job_id, label, kind, options, required, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(newId("jq"), s.companyId, jobId, label, q.kind, JSON.stringify(options), q.required ? 1 : 0, n?.n ?? 0, now()),
    auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "job_question_added", entity: "job", entityId: jobId }),
  ]);
  return { ok: true as const };
}
export async function removeQuestion(db: Db, s: Scope, jobId: string, id: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { error: "Job not found." };
  await db.prepare("DELETE FROM job_questions WHERE id = ? AND job_id = ? AND company_id = ?").bind(id, jobId, s.companyId).run();
  return { ok: true as const };
}

/* ------------------------------------------------------------------------ Applications --- */

export interface ApplyInput {
  name: string; email: string; phone: string; location: string; coverLetter: string;
  answers: Record<string, string>; keepInBank: boolean;
  cv: { name: string; bytes: Uint8Array; text: string } | null;
}

/**
 * A candidate applies through the career page. A person who already applied for this job gets an
 * email with their link instead, so the form never reveals who has applied.
 */
export async function apply(db: Db, files: Files, company: PublicCompany, jobId: string, input: ApplyInput, origin = "https://app.threeeyes.work") {
  const job = await openJob(db, company.id, jobId);
  if (!job) return { errors: { _: "This job is no longer open." } };
  const qs = await questions(db, company.id, jobId);
  const errors: Record<string, string> = {};
  const name = input.name.trim().replace(/\s+/g, " ").slice(0, 120);
  const email = input.email.trim().toLowerCase();
  if (name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) errors.email = "Enter your email address, like name@example.com.";
  const phone = input.phone.trim().slice(0, 40);
  if (phone && !/^[+()\d\s.-]{6,40}$/.test(phone)) errors.phone = "Enter a phone number, or leave it empty.";
  let mime: string | null = null;
  if (!input.cv || !input.cv.bytes.byteLength) errors.cv = "Attach your CV as a PDF or Word file.";
  else if (input.cv.bytes.byteLength > MAX_CV_BYTES) errors.cv = "Your CV is larger than 10 MB. Save it as a smaller PDF and try again.";
  else if (!(mime = sniffCv(input.cv.bytes))) errors.cv = "Attach your CV as a PDF or Word (.docx) file.";
  const answers: { q: string; a: string }[] = [];
  for (const q of qs) {
    const a = (input.answers[q.id] ?? "").trim().slice(0, q.kind === "long" ? 4000 : 500);
    if (q.required && !a) errors[`q_${q.id}`] = "Answer this question.";
    if (a && q.kind === "yesno" && a !== "Yes" && a !== "No") errors[`q_${q.id}`] = "Choose yes or no.";
    if (a && q.kind === "choice" && !q.options.includes(a)) errors[`q_${q.id}`] = "Choose one of the options.";
    answers.push({ q: q.label, a });
  }
  if (Object.keys(errors).length) return { errors };

  const t = now();
  const existing = await db.prepare("SELECT id, name, notice_sent_at FROM candidates WHERE company_id = ? AND email = ?").bind(company.id, email).first<{ id: string; name: string; notice_sent_at: string | null }>();
  if (existing && (await db.prepare("SELECT 1 AS x FROM applications WHERE job_id = ? AND candidate_id = ?").bind(jobId, existing.id).first())) {
    const link = await newLinkStmt(db, company.id, existing.id);
    await db.batch([link.stmt, db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)").bind(newId("eml"), email, ...alreadyAppliedEmail(company.name, existing.name, job.title, `${origin}/candidate/?t=${link.token}`), t)]);
    return { ok: true as const };
  }
  const candId = existing?.id ?? newId("cnd");
  const appId = newId("app"), docId = newId("doc");
  const key = `companies/${company.id}/candidates/${candId}/cv/${docId}`;
  await files.put(key, input.cv!.bytes, { httpMetadata: { contentType: mime! } });
  const text = cleanText(input.cv!.text ?? "");
  const parsed = readWithPatterns(text, input.cv!.name);
  const consent = company.bankMode === "ask" ? (input.keepInBank ? "yes" : "no") : "unknown";
  const stmts: Stmt[] = [];
  if (existing) {
    stmts.push(db.prepare(`UPDATE candidates SET name = ?, phone = COALESCE(NULLIF(?, ''), phone), location = COALESCE(NULLIF(?, ''), location), last_activity_at = ?,
        bank_consent = CASE WHEN ? = 'unknown' THEN bank_consent ELSE ? END, bank_consent_at = CASE WHEN ? = 'unknown' THEN bank_consent_at ELSE ? END WHERE id = ? AND company_id = ?`)
      .bind(name, phone, input.location.trim().slice(0, 120), t, consent, consent, consent, t, candId, company.id));
  } else {
    stmts.push(db.prepare(`INSERT INTO candidates (id, company_id, name, email, phone, headline, location, source, links, last_activity_at, created_at, bank_consent, bank_consent_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'career_page', ?, ?, ?, ?, ?)`)
      .bind(candId, company.id, name, email, phone || null, parsed.headline.slice(0, 160), input.location.trim().slice(0, 120) || parsed.location, parsed.links.join("\n"), t, t, consent, consent === "unknown" ? null : t));
  }
  stmts.push(
    db.prepare("INSERT INTO cv_documents (id, company_id, candidate_id, storage_key, filename, mime_type, size_bytes, text_content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(docId, company.id, candId, key, safeName(input.cv!.name), mime, input.cv!.bytes.byteLength, text, t),
    db.prepare("INSERT INTO applications (id, company_id, job_id, candidate_id, stage, stage_changed_at, source, cover_letter, created_at) VALUES (?, ?, ?, ?, 'applied', ?, 'career_page', ?, ?)")
      .bind(appId, company.id, jobId, candId, t, input.coverLetter.trim().slice(0, 6000), t),
    ...answers.map((a, i) => db.prepare("INSERT INTO application_answers (id, company_id, application_id, candidate_id, question, answer, position) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(newId("ans"), company.id, appId, candId, a.q, a.a, i)),
  );
  const hasLines = existing ? await db.prepare("SELECT 1 AS x FROM cv_lines WHERE candidate_id = ? AND company_id = ? LIMIT 1").bind(candId, company.id).first() : null;
  if (!hasLines) parsed.lines.slice(0, 60).forEach((l, i) => stmts.push(
    db.prepare("INSERT INTO cv_lines (id, company_id, candidate_id, kind, title, organisation, period, source_text, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?)")
      .bind(newId("ln"), company.id, candId, l.kind, l.title, l.organisation, l.period, i, t)));
  const link = await newLinkStmt(db, company.id, candId);
  stmts.push(
    link.stmt,
    db.prepare("INSERT INTO email_outbox (id, to_address, subject, body_text, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(newId("eml"), email, ...applicationEmail(company, name, job.title, consent, `${origin}/candidate/?t=${link.token}`), t),
    db.prepare("UPDATE candidates SET notice_sent_at = COALESCE(notice_sent_at, ?) WHERE id = ? AND company_id = ?").bind(t, candId, company.id),
    ...reindexStmts(db, company.id, candId),
    auditStmt(db, { companyId: company.id, action: "applied", entity: "application", entityId: appId, detail: { job: jobId, candidate: candId, bank_consent: consent } }),
  );
  try {
    await db.batch(stmts);
  } catch (e) {
    await files.delete(key);
    throw e;
  }
  return { ok: true as const, candidateId: candId };
}

export async function answersFor(db: Db, companyId: string, candidateId: string) {
  const r = await db.prepare("SELECT application_id, question, answer FROM application_answers WHERE company_id = ? AND candidate_id = ? ORDER BY position").bind(companyId, candidateId).all<{ application_id: string; question: string; answer: string }>();
  const letters = await db.prepare("SELECT id, cover_letter FROM applications WHERE company_id = ? AND candidate_id = ? AND cover_letter <> ''").bind(companyId, candidateId).all<{ id: string; cover_letter: string }>();
  const by = new Map<string, { question: string; answer: string }[]>();
  for (const a of r.results) by.set(a.application_id, [...(by.get(a.application_id) ?? []), a]);
  return { answers: by, letters: new Map(letters.results.map((l) => [l.id, l.cover_letter])) };
}

/**
 * Reads the CV lines of a new applicant with the company's AI, after the reply has been sent.
 * Patterns alone give the contact details but not the work history.
 */
export async function readApplicantLines(db: Db, companyId: string, candidateId: string, appKey: string | undefined, read?: import("../ai").AiReader) {
  const { aiConfig } = await import("./settings");
  const { loggedReader } = await import("./ai-work");
  const cfg = await aiConfig(db, companyId, appKey, "read");
  if (!cfg) return 0;
  if (await db.prepare("SELECT 1 AS x FROM cv_lines WHERE candidate_id = ? AND company_id = ? LIMIT 1").bind(candidateId, companyId).first()) return 0;
  const doc = await db.prepare("SELECT text_content FROM cv_documents WHERE candidate_id = ? AND company_id = ? ORDER BY created_at DESC LIMIT 1").bind(candidateId, companyId).first<{ text_content: string }>();
  if (!doc?.text_content) return 0;
  const out = await loggedReader(db, companyId, null, read)(cfg, doc.text_content);
  const lines = (out.lines ?? []).filter((l) => l.title).slice(0, 60);
  const t = now();
  await db.batch([
    ...lines.map((l, i) => db.prepare("INSERT INTO cv_lines (id, company_id, candidate_id, kind, title, organisation, period, source_text, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?)")
      .bind(newId("ln"), companyId, candidateId, ["experience", "education", "language", "certificate"].includes(l.kind) ? l.kind : "other", l.title.slice(0, 200), (l.organisation ?? "").slice(0, 200), (l.period ?? "").slice(0, 60), i, t)),
    db.prepare("UPDATE candidates SET headline = CASE WHEN headline = '' THEN ? ELSE headline END WHERE id = ? AND company_id = ?").bind((out.headline ?? "").slice(0, 160), candidateId, companyId),
    ...reindexStmts(db, companyId, candidateId),
  ]);
  return lines.length;
}

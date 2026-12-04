import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob, getJob } from "../src/lib/repo/jobs";
import { addCandidateToJob, listCandidates, getCandidate, pipeline } from "../src/lib/repo/candidates";
import * as settings from "../src/lib/repo/settings";
import * as intake from "../src/lib/repo/intake";
import * as bank from "../src/lib/repo/bank";
import { searchBank, toMatch } from "../src/lib/repo/search";
import { runRetention, upcomingDeletions } from "../src/lib/repo/retention";
import { readWithPatterns } from "../src/lib/cv-parse";
import * as people from "../src/lib/repo/people";
import type { Scope } from "../src/lib/scope";
import type { AiReader } from "../src/lib/ai";

let db: ReturnType<typeof testDb>;
let files: ReturnType<typeof testFiles>;
beforeEach(() => { db = testDb(); files = testFiles(); });
const B = "https://app.example";
const APP_KEY = btoa(String.fromCharCode(...new Uint8Array(32).map((_, i) => i * 7)));
async function signIn(email: string) { const { token } = await requestLoginLink(db, email, B); return (await verifyLoginLink(db, token))!; }
const pdf = (extra = "") => new TextEncoder().encode("%PDF-1.7 fictional " + extra);
const job = { title: "Site manager", location: "Uppsala", employmentType: "full_time", workMode: "on_site", description: "" };
const noAi = { cfg: null, read: (async () => ({})) as AiReader };

async function setup() {
  const { userId } = await signIn("admin@lindqvist.example");
  const c = (await createCompany(db, userId, { name: "Lindqvist Bygg AB", orgNumber: "559900-0001", country: "SE", adminName: "Maja" })) as { id: string };
  const admin: Scope = { userId, companyId: c.id, role: "admin" };
  const j = (await createJob(db, admin, job)) as { id: string };
  return { admin, jobId: j.id, companyId: c.id };
}

describe("reading CVs with patterns", () => {
  it("finds name, email, phone, headline and links", () => {
    const p = readWithPatterns("CURRICULUM VITAE\nElin Sandgren\nSite manager\nelin.sandgren@example.com | +46 70 123 45 67\nlinkedin.com/in/elin-sandgren-fiktiv\n\nExperience…");
    expect(p).toMatchObject({ name: "Elin Sandgren", headline: "Site manager", email: "elin.sandgren@example.com", phone: "+46 70 123 45 67", links: ["linkedin.com/in/elin-sandgren-fiktiv"] });
  });
  it("handles names in capitals and falls back to the email", () => {
    expect(readWithPatterns("TOMAS KIVELÄ\nt.k@example.com").name).toBe("Tomas Kivelä");
    expect(readWithPatterns("Resume 2026\n\nanna.berg@example.com").name).toBe("Anna Berg");
  });
});

describe("Boolean search", () => {
  it("builds safe FTS queries", () => {
    expect(toMatch("site manager")).toBe('"site"* AND "manager"*');
    expect(toMatch('"project manager" OR foreman -trainee')).toBe('(("project manager" OR "foreman"*)) NOT "trainee"*');
    expect(toMatch("C# NEAR( ) *")).toBe('"C"* AND "NEAR"*');
    expect(toMatch("-only")).toBeNull();
  });
});

describe("company settings", () => {
  it("stores the AI key encrypted and never returns it", async () => {
    const { admin } = await setup();
    expect(await settings.getSettings(db, admin.companyId)).toMatchObject({ intake_bulk: true, intake_email: false, retention_months: 6, has_ai_key: false });
    const r = await settings.saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: true, retention_months: 12, ai_reading: true, ai_provider: "mistral", ai_model: "", recruiters_see_bank: true, ai_key: "fictional-key-0123456789abcdef" }, APP_KEY);
    expect(r).toEqual({ ok: true });
    const raw = db.raw.prepare("SELECT ai_key_enc FROM company_settings").get() as { ai_key_enc: string };
    expect(raw.ai_key_enc).toMatch(/^v1\./);
    expect(raw.ai_key_enc).not.toContain("fictional");
    expect(await settings.getSettings(db, admin.companyId)).toMatchObject({ has_ai_key: true, retention_months: 12, ai_provider: "mistral" });
    expect(await settings.aiConfig(db, admin.companyId, APP_KEY)).toMatchObject({ provider: "mistral", model: "mistral-large-latest", apiKey: "fictional-key-0123456789abcdef" });
    const audit = db.raw.prepare("SELECT detail FROM audit_log WHERE action = 'settings_changed'").get() as { detail: string };
    expect(audit.detail).not.toContain("fictional");
    // Switching provider without a new key drops the old one.
    await settings.saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: true, retention_months: 12, ai_reading: true, ai_provider: "openai", ai_model: "", recruiters_see_bank: true }, APP_KEY);
    expect((await settings.getSettings(db, admin.companyId)).has_ai_key).toBe(false);
  });
  it("is admin only", async () => {
    const { admin } = await setup();
    await expect(settings.saveSettings(db, { ...admin, role: "hr" }, { intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6, ai_reading: false, ai_provider: "", ai_model: "", recruiters_see_bank: true }, APP_KEY)).rejects.toThrow();
  });
});

describe("bulk upload and review", () => {
  it("reads, de-duplicates, confirms, notifies and indexes", async () => {
    const { admin, jobId } = await setup();
    await addCandidateToJob(db, admin, jobId, { name: "Elin S", email: "elin.sandgren@example.com" });
    const batch = intake.newBatchId();
    const ai: AiReader = async () => ({ name: "Tomas Kivelä", headline: "Foreman", location: "Tampere, Finland", lines: [{ kind: "experience", title: "Foreman", organisation: "Fiktiv Rakennus Oy", period: "2019–2024" }] });
    const a = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "elin.pdf", bytes: pdf(), text: "Elin Sandgren\nSite manager\nelin.sandgren@example.com" }, noAi)) as { id: string };
    const b = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "tomas.pdf", bytes: pdf(), text: "TOMAS KIVELÄ\ntomas.kivela@example.com\nConcrete formwork, tower cranes" }, { cfg: { provider: "anthropic", model: "x", apiKey: "k", region: "global", base: "https://api.anthropic.com", task: "read" }, read: ai })) as { id: string };
    const c = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "junk.pdf", bytes: pdf(), text: "" }, noAi)) as { id: string; warning: string };
    expect(c.warning).toContain("scanned");
    expect(await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "x.exe", bytes: new Uint8Array([77, 90, 0, 0]), text: "" }, noAi)).toMatchObject({ error: expect.stringContaining("PDF") });
    const failingAi: AiReader = async () => { throw new Error("401 invalid key"); };
    const d = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "d.pdf", bytes: pdf(), text: "Anna Berg\nanna.berg@example.com" }, { cfg: { provider: "openai", model: "", apiKey: "k", region: "global", base: "https://api.openai.com", task: "read" }, read: failingAi })) as { warning: string };
    expect(d.warning).toContain("AI reading failed");

    const items = await intake.getBatch(db, admin, batch);
    expect(items).toHaveLength(4);
    expect(items.find((i) => i.id === a.id)!.duplicate?.name).toBe("Elin S");
    const t = items.find((i) => i.id === b.id)!;
    expect(t.parsed).toMatchObject({ name: "Tomas Kivelä", email: "tomas.kivela@example.com", readBy: "anthropic" });

    const res = await intake.confirmBatch(db, admin, batch, [
      { id: a.id, include: true, name: "Elin Sandgren", email: "elin.sandgren@example.com", phone: "", headline: "Site manager", location: "", tags: "" },
      { id: b.id, include: true, name: "Tomas Kivelä", email: "tomas.kivela@example.com", phone: "", headline: "Foreman", location: "Tampere", tags: "concrete, Tower Cranes" },
      { id: c.id, include: false, name: "", email: "", phone: "", headline: "", location: "", tags: "" },
    ], files, "Lindqvist Bygg AB");
    expect(res).toMatchObject({ created: 1, updated: 1, discarded: 1, errors: {} });
    expect(files.store.has(`companies/${admin.companyId}/intake/${c.id}`)).toBe(false);
    // Elin was already on the job: not added twice. Tomas joins the job with his AI-read work history.
    expect((await pipeline(db, admin, jobId)).map((x) => x.name).sort()).toEqual(["Elin Sandgren", "Tomas Kivelä"]);
    const tomas = (await listCandidates(db, admin)).find((x) => x.name === "Tomas Kivelä")!;
    expect((await getCandidate(db, admin, tomas.id))!.lines[0]).toMatchObject({ title: "Foreman", organisation: "Fiktiv Rakennus Oy" });
    expect(await bank.getTags(db, admin, tomas.id)).toEqual(["concrete", "tower-cranes"]);
    // Privacy notice to both (Elin had none yet), and no second one later.
    const notices = db.raw.prepare("SELECT to_address, subject, body_text FROM email_outbox WHERE subject LIKE '%has your CV'").all() as { to_address: string; body_text: string }[];
    expect(notices.map((n) => n.to_address).sort()).toEqual(["elin.sandgren@example.com", "tomas.kivela@example.com"]);
    expect(notices[0].body_text).toContain("6 months");

    // Search: free text from the CV, Boolean, tags and filters.
    expect((await searchBank(db, admin, { q: "cranes" })).rows.map((r) => r.name)).toEqual(["Tomas Kivelä"]);
    expect((await searchBank(db, admin, { q: "kivela" })).rows.map((r) => r.name)).toEqual(["Tomas Kivelä"]);
    expect((await searchBank(db, admin, { q: "site OR foreman" })).total).toBe(2);
    expect((await searchBank(db, admin, { q: "manager -foreman" })).rows.map((r) => r.name)).toEqual(["Elin Sandgren"]);
    expect((await searchBank(db, admin, { tag: "concrete" })).total).toBe(1);
    expect((await searchBank(db, admin, { location: "tamp" })).total).toBe(1);
    expect((await searchBank(db, admin, { source: "bulk_upload" })).rows.map((r) => r.name)).toEqual(["Tomas Kivelä"]);
  });

  it("respects the channel switches and job access", async () => {
    const { admin, jobId } = await setup();
    await settings.saveSettings(db, admin, { intake_bulk: false, intake_bank: false, intake_email: false, retention_months: 6, ai_reading: false, ai_provider: "", ai_model: "", recruiters_see_bank: true }, APP_KEY);
    const batch = intake.newBatchId();
    expect(await intake.addToIntake(db, files, admin, { batchId: batch, jobId, channel: "bulk", name: "a.pdf", bytes: pdf(), text: "x" }, noAi)).toMatchObject({ error: expect.stringContaining("turned off") });
    expect(await intake.addToIntake(db, files, admin, { batchId: batch, jobId: null, channel: "bank", name: "a.pdf", bytes: pdf(), text: "x" }, noAi)).toMatchObject({ error: expect.stringContaining("turned off") });
    await expect(intake.addToIntake(db, files, { ...admin, role: "hiring_manager" }, { batchId: batch, jobId, channel: "bulk", name: "a.pdf", bytes: pdf(), text: "x" }, noAi)).rejects.toThrow();
  });
});

describe("CV bank access and tools", () => {
  it("lets recruiters search the bank unless the company turns it off; hiring managers never", async () => {
    const { admin, jobId } = await setup();
    const batch = intake.newBatchId();
    const x = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId: null, channel: "bank", name: "a.pdf", bytes: pdf(), text: "Ida Marklund\nida@example.com\nBIM coordinator" }, noAi)) as { id: string };
    await intake.confirmBatch(db, admin, batch, [{ id: x.id, include: true, name: "Ida Marklund", email: "ida@example.com", phone: "", headline: "BIM coordinator", location: "Västerås", tags: "bim" }], files, "L");
    const inv = (await people.inviteMember(db, admin, { email: "rec@lindqvist.example", role: "recruiter", jobId }, B, "Maja", "L")) as { url: string };
    const rec = await signIn("rec@lindqvist.example");
    await people.acceptInvite(db, decodeURIComponent(inv.url.split("token=")[1]), rec.userId, "rec@lindqvist.example");
    const rs: Scope = { userId: rec.userId, companyId: admin.companyId, role: "recruiter" };
    expect((await searchBank(db, rs, { q: "bim" })).total).toBe(1);
    const hm: Scope = { userId: rec.userId, companyId: admin.companyId, role: "hiring_manager" };
    expect((await searchBank(db, hm, { q: "bim" })).total).toBe(0);
    await settings.saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6, ai_reading: false, ai_provider: "", ai_model: "", recruiters_see_bank: false }, APP_KEY);
    expect((await searchBank(db, rs, { q: "bim" })).total).toBe(0);
    await settings.saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6, ai_reading: false, ai_provider: "", ai_model: "", recruiters_see_bank: true }, APP_KEY);

    const id = (await searchBank(db, rs, { q: "ida" })).rows[0].id;
    expect(await bank.setRating(db, rs, id, 4)).toEqual({ ok: true });
    expect(await bank.addNote(db, rs, id, "Strong on Revit. Open to Stockholm.")).toEqual({ ok: true });
    expect((await bank.listNotes(db, rs, id))[0].body).toContain("Revit");
    expect((await searchBank(db, rs, { minRating: 4 })).total).toBe(1);
    expect(await bank.saveSearch(db, rs, "BIM people", "q=bim&page=3")).toEqual({ ok: true });
    expect((await bank.listSavedSearches(db, rs))[0]).toMatchObject({ name: "BIM people", query: "q=bim" });
    expect(await bank.addManyToJob(db, rs, jobId, [id])).toMatchObject({ added: 1 });
    expect(await bank.addManyToJob(db, rs, jobId, [id])).toMatchObject({ added: 0, skipped: 1 });
    expect((await searchBank(db, rs, { jobId, stage: "applied" })).total).toBe(1);
  });
});

describe("intake email per job", () => {
  it("accepts mail for an active job address and the browser attaches the CV", async () => {
    const { admin, jobId } = await setup();
    expect(await intake.enableJobEmail(db, admin, jobId)).toMatchObject({ error: expect.stringContaining("turned off") });
    await settings.saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: true, retention_months: 6, ai_reading: false, ai_provider: "", ai_model: "", recruiters_see_bank: true }, APP_KEY);
    await intake.enableJobEmail(db, admin, jobId);
    const code = (db.raw.prepare("SELECT intake_code FROM jobs WHERE id = ?").get(jobId) as { intake_code: string }).intake_code;
    expect(code).toMatch(/^[a-z2-9]{8}$/);
    expect(await intake.receiveEmail(db, files, { to: "apply+nosuch1@threeeyes.work", from: "x@example.com", subject: "CV", raw: new Uint8Array(10) })).toMatchObject({ reject: expect.any(String) });
    const r = (await intake.receiveEmail(db, files, { to: intake.intakeAddress(code), from: "Noor.Haddad@example.com", subject: "Application: site manager", raw: new TextEncoder().encode("From: x\r\n\r\nhi") })) as { id: string };
    expect(r.id).toBeTruthy();
    const pending = await intake.pendingBatches(db, admin);
    expect(pending[0]).toMatchObject({ channel: "email", job_id: jobId, unopened: 1 });
    expect(await intake.openRawEmail(db, files, admin, r.id)).not.toBeNull();
    expect(await intake.attachFromEmail(db, files, admin, r.id, { name: "noor-cv.pdf", bytes: pdf(), text: "Site manager with eight years in housing.", senderName: "Noor Haddad" }, noAi)).toEqual({ ok: true });
    const [item] = await intake.getBatch(db, admin, `email_${jobId}`);
    expect(item.parsed).toMatchObject({ email: "noor.haddad@example.com", name: "Noor Haddad" });
    expect(item.mime_type).toBe("application/pdf");
    expect([...files.store.keys()].some((k) => k.endsWith(".eml"))).toBe(false);
    await intake.disableJobEmail(db, admin, jobId);
    expect(await intake.receiveEmail(db, files, { to: intake.intakeAddress(code), from: "x@example.com", subject: "", raw: new Uint8Array(10) })).toMatchObject({ reject: expect.any(String) });
  });
});

describe("retention clean-up", () => {
  it("deletes candidates past the retention period with no open application", async () => {
    const { admin, jobId } = await setup();
    const a = (await addCandidateToJob(db, admin, jobId, { name: "Open Application", email: "open@example.com" })) as { candidateId: string };
    const batch = intake.newBatchId();
    const x = (await intake.addToIntake(db, files, admin, { batchId: batch, jobId: null, channel: "bank", name: "a.pdf", bytes: pdf(), text: "Old Candidate\nold@example.com" }, noAi)) as { id: string };
    await intake.confirmBatch(db, admin, batch, [{ id: x.id, include: true, name: "Old Candidate", email: "old@example.com", phone: "", headline: "", location: "", tags: "x1" }], files, "L");
    const later = new Date(Date.now() + 7 * 30 * 86400_000).toISOString();
    expect(await upcomingDeletions(db, admin.companyId, 220)).toBe(1);
    const r = await runRetention(db, files, later);
    expect(r.candidates).toBe(1);
    expect((await listCandidates(db, admin)).map((c) => c.id)).toEqual([a.candidateId]);
    expect((await searchBank(db, admin, { q: "old" })).total).toBe(0);
    expect([...files.store.keys()]).toHaveLength(0);
    const log = db.raw.prepare("SELECT detail FROM audit_log WHERE action = 'candidate_deleted'").get() as { detail: string };
    expect(log.detail).not.toContain("old@example.com");
  });
});

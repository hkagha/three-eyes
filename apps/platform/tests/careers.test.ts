import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob, setJobStatus } from "../src/lib/repo/jobs";
import { moveStage } from "../src/lib/repo/candidates";
import { runRetention } from "../src/lib/repo/retention";
import * as careers from "../src/lib/repo/careers";
import * as portal from "../src/lib/repo/portal";
import type { Scope } from "../src/lib/scope";

let db: ReturnType<typeof testDb>;
let files: ReturnType<typeof testFiles>;
beforeEach(() => { db = testDb(); files = testFiles(); });
const B = "https://app.example";
const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
const CV_TEXT = "Johanna Lund\nj.lund@example.com\nSite manager, Fiktiv Bygg AB 2021 - 2026\nMSc Civil Engineering, Example University 2011 - 2016";

async function setup() {
  const { token } = await requestLoginLink(db, "admin@example.com", B);
  const { userId } = (await verifyLoginLink(db, token))!;
  const c = (await createCompany(db, userId, { name: "Fiktiv Bygg AB", orgNumber: "559900-0001", country: "SE", adminName: "Ida" })) as { id: string };
  const admin: Scope = { userId, companyId: c.id, role: "admin" };
  const j = (await createJob(db, admin, { title: "Site manager", location: "Uppsala", employmentType: "full_time", workMode: "on_site", description: "Lead our sites." })) as { id: string };
  await setJobStatus(db, admin, j.id, "published");
  const car = await careers.careers(db, c.id);
  const company = (await careers.companyBySlug(db, car.slug))!;
  return { admin, jobId: j.id, company };
}
const tokenFrom = (body: string) => /\/candidate\/\?t=([\w-]+)/.exec(body)![1];
const lastMail = (to: string) => db.raw.prepare("SELECT subject, body_text FROM email_outbox WHERE to_address = ? ORDER BY rowid DESC LIMIT 1").get(to) as { subject: string; body_text: string };
const input = (extra: Partial<careers.ApplyInput> = {}): careers.ApplyInput => ({
  name: "Johanna Lund", email: "J.Lund@example.com", phone: "", location: "Uppsala", coverLetter: "I build things.", answers: {}, keepInBank: true,
  cv: { name: "cv.pdf", bytes: PDF, text: CV_TEXT }, ...extra,
});

describe("career page", () => {
  it("gives each company a slug from its name and lets the admin change it", async () => {
    const { admin, company } = await setup();
    expect(company.slug).toBe("fiktiv-bygg");
    expect(await careers.saveCareers(db, files, admin, { on: true, slug: "Bad Slug", intro: "", color: "#1b2a41", website: "", privacyContact: "", bankMode: "ask" })).toMatchObject({ errors: { slug: expect.any(String) } });
    expect(await careers.saveCareers(db, files, admin, { on: true, slug: "fiktiv", intro: "We build homes.", color: "#ffee00", website: "", privacyContact: "", bankMode: "ask" })).toMatchObject({ errors: { color: expect.stringContaining("light") } });
    expect(await careers.saveCareers(db, files, admin, { on: true, slug: "fiktiv", intro: "We build homes.", color: "#1b2a41", website: "https://example.com", privacyContact: "privacy@example.com", bankMode: "notify" })).toEqual({ ok: true });
    expect(await careers.companyBySlug(db, "fiktiv")).toMatchObject({ intro: "We build homes.", bankMode: "notify" });
    await careers.saveCareers(db, files, admin, { on: false, slug: "fiktiv", intro: "", color: "#1b2a41", website: "", privacyContact: "", bankMode: "ask" });
    expect(await careers.companyBySlug(db, "fiktiv")).toBeNull();
  });

  it("lists only open jobs and checks required questions", async () => {
    const { admin, jobId, company } = await setup();
    expect((await careers.openJobs(db, company.id)).map((j) => j.id)).toEqual([jobId]);
    expect(await careers.addQuestion(db, admin, jobId, { label: "Do you hold a driving licence?", kind: "yesno", options: "", required: true })).toEqual({ ok: true });
    expect(await careers.addQuestion(db, admin, jobId, { label: "Notice period", kind: "choice", options: "None", required: false })).toMatchObject({ error: expect.any(String) });
    const [q] = await careers.questions(db, company.id, jobId);
    expect(await careers.apply(db, files, company, jobId, input())).toMatchObject({ errors: { [`q_${q.id}`]: expect.any(String) } });
    expect(await careers.apply(db, files, company, jobId, input({ cv: { name: "x.txt", bytes: new Uint8Array([1, 2, 3]), text: "" } }))).toMatchObject({ errors: { cv: expect.any(String) } });
    await setJobStatus(db, admin, jobId, "closed");
    expect(await careers.apply(db, files, company, jobId, input())).toMatchObject({ errors: { _: expect.any(String) } });
  });
});

describe("applying and the candidate's page", () => {
  it("creates the candidate, stores the CV and answers, and sends the notice with a link", async () => {
    const { admin, jobId, company } = await setup();
    await careers.addQuestion(db, admin, jobId, { label: "Do you hold a driving licence?", kind: "yesno", options: "", required: true });
    const [q] = await careers.questions(db, company.id, jobId);
    const r = (await careers.apply(db, files, company, jobId, input({ answers: { [q.id]: "Yes" } }), B)) as { candidateId: string };
    expect(r.candidateId).toBeTruthy();
    const cand = db.raw.prepare("SELECT email, source, bank_consent FROM candidates WHERE id = ?").get(r.candidateId);
    expect(cand).toEqual({ email: "j.lund@example.com", source: "career_page", bank_consent: "yes" });
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM cv_documents WHERE candidate_id = ?").get(r.candidateId)).toEqual({ n: 1 });
    const { answers } = await careers.answersFor(db, company.id, r.candidateId);
    expect([...answers.values()][0]).toMatchObject([{ question: "Do you hold a driving licence?", answer: "Yes" }]);
    const mail = lastMail("j.lund@example.com");
    expect(mail.subject).toBe("Your application for Site manager");
    expect(mail.body_text).toContain("You chose to stay in our CV bank");

    // Applying again doesn't reveal anything; the person gets their link instead.
    expect(await careers.apply(db, files, company, jobId, input({ answers: { [q.id]: "No" } }), B)).toEqual({ ok: true });
    expect(lastMail("j.lund@example.com").subject).toContain("already applied");
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM applications").get()).toEqual({ n: 1 });

    const p = (await portal.portal(db, tokenFrom(mail.body_text)))!;
    expect(p).toMatchObject({ name: "Johanna Lund", bankConsent: "yes", applications: [{ job: "Site manager", stage: "applied" }] });
    expect(await portal.portal(db, "wrong")).toBeNull();
  });

  it("sends clarification questions and records the answers", async () => {
    const { admin, jobId, company } = await setup();
    const { candidateId } = (await careers.apply(db, files, company, jobId, input(), B)) as { candidateId: string };
    expect(await portal.sendClarifications(db, admin, candidateId, B)).toMatchObject({ error: expect.any(String) });
    await portal.addClarification(db, admin, candidateId, "Did the two roles overlap in 2021?");
    expect(await portal.sendClarifications(db, admin, candidateId, B)).toEqual({ ok: true });
    const mail = lastMail("j.lund@example.com");
    expect(mail.subject).toBe("Fiktiv Bygg AB has a question about your CV");
    const p = (await portal.portal(db, tokenFrom(mail.body_text)))!;
    expect(await portal.answerQuestion(db, null, p, p.questions[0].id, "Yes, for two months.")).toEqual({ ok: true });
    expect((await portal.clarifications(db, admin, candidateId))[0]).toMatchObject({ status: "answered", answer: "Yes, for two months." });
  });

  it("lets the candidate withdraw, change the bank choice, export and ask for deletion", async () => {
    const { admin, jobId, company } = await setup();
    const { candidateId } = (await careers.apply(db, files, company, jobId, input(), B)) as { candidateId: string };
    let p = (await portal.portal(db, tokenFrom(lastMail("j.lund@example.com").body_text)))!;
    expect(await portal.withdraw(db, p, p.applications[0].id)).toEqual({ ok: true });
    await portal.setBankConsent(db, p, false);
    p = (await portal.portal(db, p.token))!;
    expect(p).toMatchObject({ bankConsent: "no", applications: [{ stage: "withdrawn" }] });
    const data = await portal.exportData(db, p);
    expect(data.cover_letters).toEqual([{ job: "Site manager", cover_letter: "I build things." }]);
    expect(await portal.requestData(db, p, "delete", "")).toEqual({ ok: true });
    expect(await portal.requestData(db, p, "delete", "")).toMatchObject({ error: expect.any(String) });
    const [req] = await portal.openRequests(db, admin);
    expect(req).toMatchObject({ kind: "delete", candidate: "Johanna Lund" });
    expect(await portal.closeRequest(db, admin, req.id, "declined", "no")).toMatchObject({ error: expect.any(String) });
    expect(await portal.closeRequest(db, admin, req.id, "done", "We have deleted your details.")).toEqual({ ok: true });
    // Said no to the CV bank and the process ended: deleted in the nightly clean-up.
    await runRetention(db, files);
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM candidates WHERE id = ?").get(candidateId)).toEqual({ n: 0 });
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM application_answers").get()).toEqual({ n: 0 });
  });

  it("asks to keep a CV two weeks after the process ends, and deletes it if there's no answer", async () => {
    const { admin, jobId, company } = await setup();
    const { candidateId } = (await careers.apply(db, files, company, jobId, input({ email: "s.niemi@example.com" }), B)) as { candidateId: string };
    db.raw.prepare("UPDATE candidates SET bank_consent = 'unknown' WHERE id = ?").run(candidateId);
    const app = db.raw.prepare("SELECT id FROM applications WHERE candidate_id = ?").get(candidateId) as { id: string };
    await moveStage(db, admin, app.id, "rejected");
    expect(await portal.askToKeep(db, B)).toBe(0);
    const later = new Date(Date.now() + 15 * 86400_000).toISOString();
    expect(await portal.askToKeep(db, B, later)).toBe(1);
    expect(lastMail("s.niemi@example.com").subject).toBe("May Fiktiv Bygg AB keep your CV?");
    expect(await portal.askToKeep(db, B, later)).toBe(0);
    await runRetention(db, files, new Date(Date.now() + 20 * 86400_000).toISOString());
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM candidates WHERE id = ?").get(candidateId)).toEqual({ n: 1 });
    await runRetention(db, files, new Date(Date.now() + 50 * 86400_000).toISOString());
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM candidates WHERE id = ?").get(candidateId)).toEqual({ n: 0 });
  });

  it("sends fresh links without saying whether the email is known", async () => {
    const { jobId, company } = await setup();
    await careers.apply(db, files, company, jobId, input(), B);
    expect(await portal.sendLinks(db, "nobody@example.com", B)).toEqual({ ok: true });
    expect(await portal.sendLinks(db, "j.lund@example.com", B)).toEqual({ ok: true });
    expect(lastMail("j.lund@example.com").subject).toBe("Your link to Fiktiv Bygg AB");
  });
});

describe("reading an applicant's CV", () => {
  it("reads the lines with the company's AI after applying", async () => {
    const { admin, jobId, company } = await setup();
    const KEY = btoa(String.fromCharCode(...new Uint8Array(32).map((_, i) => i * 7)));
    const { saveSettings } = await import("../src/lib/repo/settings");
    await saveSettings(db, admin, { intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6, ai_reading: true, ai_model: "", recruiters_see_bank: true, ai_provider: "openai", ai_region: "eu", ai_key: "fictional-key-0123456789abcdef" }, KEY);
    const { candidateId } = (await careers.apply(db, files, company, jobId, input(), B)) as { candidateId: string };
    const n = await careers.readApplicantLines(db, company.id, candidateId, KEY, async () => ({ headline: "Site manager", lines: [{ kind: "experience", title: "Site manager", organisation: "Fiktiv Bygg AB", period: "2021–2026" }] }));
    expect(n).toBe(1);
    expect(await careers.readApplicantLines(db, company.id, candidateId, KEY, async () => ({ lines: [] }))).toBe(0);
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM ai_operations WHERE task = 'read'").get()).toEqual({ n: 1 });
  });
});

import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { requestLoginLink, verifyLoginLink, readSession, endSession, safeNextPath } from "../src/lib/repo/auth";
import { createCompany, trialDaysLeft } from "../src/lib/repo/companies";
import { createJob, listJobs, getJob, setJobStatus, updateJob } from "../src/lib/repo/jobs";
import { addCandidateToJob, pipeline, moveStage, getCandidate, addLines } from "../src/lib/repo/candidates";
import type { Scope } from "../src/lib/scope";

const BASE = "https://app.example";
type T = ReturnType<typeof testDb>;

async function signIn(db: T, email: string) {
  const { token } = await requestLoginLink(db, email, BASE);
  const v = await verifyLoginLink(db, token);
  return v!;
}
async function companyFor(db: T, email: string, org: string): Promise<Scope> {
  const { userId } = await signIn(db, email);
  const r = await createCompany(db, userId, { name: `Company ${org}`, orgNumber: org, country: "SE", adminName: "Admin" });
  return { userId, companyId: (r as { id: string }).id, role: "admin" };
}
const job = { title: "Logistics Analyst", location: "Gothenburg", employmentType: "full_time", workMode: "hybrid", description: "" };

let db: T;
beforeEach(() => { db = testDb(); });

describe("sign-in links", () => {
  it("signs in once, creates the user, and queues an email", async () => {
    const { token, url } = await requestLoginLink(db, " Anna@Example.se ", BASE);
    expect(url).toContain("/login/verify/?token=");
    const mail = await db.prepare("SELECT to_address, body_text FROM email_outbox").first<{ to_address: string; body_text: string }>();
    expect(mail?.to_address).toBe("anna@example.se");
    expect(mail?.body_text).toContain(url);
    const first = await verifyLoginLink(db, token);
    expect(first?.sessionId).toBeTruthy();
    expect(await verifyLoginLink(db, token)).toBeNull();
    const s = await readSession(db, first!.sessionId);
    expect(s?.email).toBe("anna@example.se");
    await endSession(db, first!.sessionId);
    expect(await readSession(db, first!.sessionId)).toBeNull();
  });
  it("rejects expired and unknown tokens, and stores only hashes", async () => {
    const { token } = await requestLoginLink(db, "a@example.se", BASE);
    db.raw.exec("UPDATE login_tokens SET expires_at = '2000-01-01T00:00:00.000Z'");
    expect(await verifyLoginLink(db, token)).toBeNull();
    expect(await verifyLoginLink(db, "nope")).toBeNull();
    const stored = db.raw.prepare("SELECT token_hash FROM login_tokens").get() as { token_hash: string };
    expect(stored.token_hash).not.toBe(token);
  });
  it("rejects malformed emails", async () => {
    await expect(requestLoginLink(db, "not-an-email", BASE)).rejects.toThrow();
  });
  it("sends at most five links to one address in fifteen minutes", async () => {
    for (let i = 0; i < 5; i++) expect((await requestLoginLink(db, "flood@example.se", BASE)).limited).toBe(false);
    const sixth = await requestLoginLink(db, "flood@example.se", BASE);
    expect(sixth.limited).toBe(true);
    expect((db.raw.prepare("SELECT COUNT(*) AS n FROM email_outbox WHERE to_address = 'flood@example.se'").get() as { n: number }).n).toBe(5);
    expect((await requestLoginLink(db, "other@example.se", BASE)).limited).toBe(false);
  });
  it("only sends people on to paths on this site after sign-in", () => {
    expect(safeNextPath("/app/jobs/")).toBe("/app/jobs/");
    for (const bad of ["//evil.example", "/\\evil.example", "https://evil.example", "/\tevil", "app/"]) expect(safeNextPath(bad)).toBe("");
  });
});

describe("company signup", () => {
  it("starts a 90-day trial with the user as admin", async () => {
    const { userId } = await signIn(db, "admin@example.se");
    const r = await createCompany(db, userId, { name: "Example Logistics AB", orgNumber: "556000-0000", country: "SE", adminName: "Anna" });
    expect("id" in r).toBe(true);
    const c = db.raw.prepare("SELECT status, trial_ends_at FROM companies").get() as { status: string; trial_ends_at: string };
    expect(c.status).toBe("trial");
    expect(trialDaysLeft(c.trial_ends_at)).toBeGreaterThanOrEqual(89);
  });
  it("refuses a duplicate organisation number and bad input", async () => {
    await companyFor(db, "a@example.se", "556000-0001");
    const { userId } = await signIn(db, "b@example.se");
    const dup = await createCompany(db, userId, { name: "X", orgNumber: "556000-0001", country: "SE", adminName: "B" });
    expect(dup).toHaveProperty("errors");
    const bad = await createCompany(db, userId, { name: "", orgNumber: "?", country: "US", adminName: "" });
    expect(Object.keys((bad as { errors: object }).errors)).toEqual(expect.arrayContaining(["name", "orgNumber", "country", "adminName"]));
  });
});

describe("jobs and pipeline", () => {
  it("creates, edits, publishes and lists jobs", async () => {
    const s = await companyFor(db, "a@example.se", "556000-0002");
    const { id } = (await createJob(db, s, job)) as { id: string };
    await updateJob(db, s, id, { ...job, title: "Senior Logistics Analyst" });
    expect(await setJobStatus(db, s, id, "published")).toBe(true);
    const j = await getJob(db, s, id);
    expect(j?.title).toBe("Senior Logistics Analyst");
    expect(j?.status).toBe("published");
    expect(j?.published_at).toBeTruthy();
    expect((await listJobs(db, s)).length).toBe(1);
  });
  it("validates salary ranges", async () => {
    const s = await companyFor(db, "a@example.se", "556000-0003");
    const r = await createJob(db, s, { ...job, salaryMin: 50000, salaryMax: 40000, salaryCurrency: "SEK" });
    expect(r).toHaveProperty("errors.salaryMax");
  });
  it("adds candidates, counts verified lines and moves stages", async () => {
    const s = await companyFor(db, "a@example.se", "556000-0004");
    const { id: jobId } = (await createJob(db, s, job)) as { id: string };
    const a = (await addCandidateToJob(db, s, jobId, { name: "Sara Lindqvist", email: "sara@example.se" })) as { id: string; candidateId: string };
    await addLines(db, s, a.candidateId, [{ kind: "experience", title: "Logistics Analyst" }, { kind: "education", title: "MSc" }]);
    db.raw.exec("UPDATE cv_lines SET status = 'verified' WHERE kind = 'education'");
    const [card] = await pipeline(db, s, jobId);
    expect(card).toMatchObject({ name: "Sara Lindqvist", stage: "applied", lines_total: 2, lines_verified: 1 });
    expect(await moveStage(db, s, a.id, "hired")).toHaveProperty("error");
    expect(await moveStage(db, s, a.id, "hired", "2027-01-15")).toEqual({ ok: true });
    const dup = await addCandidateToJob(db, s, jobId, { name: "Sara", email: "SARA@example.se" });
    expect(dup).toHaveProperty("errors.email");
  });
  it("blocks writes once a trial has expired", async () => {
    const s = await companyFor(db, "a@example.se", "556000-0005");
    db.raw.exec("UPDATE companies SET status = 'expired'");
    await expect(createJob(db, s, job)).rejects.toThrow(/read-only/);
  });
  it("lets hiring managers read but not edit", async () => {
    const s = await companyFor(db, "a@example.se", "556000-0006");
    await createJob(db, s, job);
    const hm: Scope = { ...s, role: "hiring_manager" };
    expect((await listJobs(db, hm)).length).toBe(1);
    await expect(createJob(db, hm, job)).rejects.toThrow();
  });
});

describe("company isolation", () => {
  it("never returns or changes another company's data", async () => {
    const a = await companyFor(db, "a@example.se", "556000-0010");
    const b = await companyFor(db, "b@example.se", "556000-0011");
    const { id: jobId } = (await createJob(db, a, job)) as { id: string };
    const app = (await addCandidateToJob(db, a, jobId, { name: "Sara", email: "sara@example.se" })) as { id: string; candidateId: string };

    expect(await getJob(db, b, jobId)).toBeNull();
    expect(await listJobs(db, b)).toEqual([]);
    expect(await pipeline(db, b, jobId)).toEqual([]);
    expect(await getCandidate(db, b, app.candidateId)).toBeNull();
    expect(await setJobStatus(db, b, jobId, "closed")).toBe(false);
    expect(await updateJob(db, b, jobId, { ...job, title: "Hijacked" })).toHaveProperty("errors");
    expect(await moveStage(db, b, app.id, "rejected")).toHaveProperty("error");
    expect(await addCandidateToJob(db, b, jobId, { name: "X", email: "x@example.se" })).toHaveProperty("errors");
    expect(await addLines(db, b, app.candidateId, [{ kind: "other", title: "x" }])).toHaveProperty("error");

    const still = await getJob(db, a, jobId);
    expect(still?.title).toBe("Logistics Analyst");
    expect(still?.status).toBe("draft");
  });
  it("writes an audit entry for each change", async () => {
    const a = await companyFor(db, "a@example.se", "556000-0012");
    const { id } = (await createJob(db, a, job)) as { id: string };
    await setJobStatus(db, a, id, "published");
    const actions = (db.raw.prepare("SELECT action FROM audit_log WHERE company_id = ? ORDER BY at").all(a.companyId) as { action: string }[]).map((r) => r.action);
    expect(actions).toEqual(expect.arrayContaining(["company_created", "job_created", "job_published"]));
  });
});

describe("CV documents", () => {
  const pdf = new TextEncoder().encode("%PDF-1.7\n1 0 obj<<>>endobj\n%%EOF");
  it("stores a PDF under the company's prefix, lists it, and logs every opening", async () => {
    const { testFiles } = await import("./files-shim");
    const { uploadCv, listCvDocuments, openCvDocument } = await import("../src/lib/repo/documents");
    const files = testFiles();
    const s = await companyFor(db, "hr@example.se", "556100-0001");
    const j = (await createJob(db, s, job)) as { id: string };
    const a = (await addCandidateToJob(db, s, j.id, { name: "Ida Berg", email: "ida@example.se" })) as { candidateId: string };
    const r = await uploadCv(db, files, s, a.candidateId, { name: "../../Ida CV.pdf", type: "text/plain", bytes: pdf });
    expect("id" in r).toBe(true);
    const [key] = [...files.store.keys()];
    expect(key.startsWith(`companies/${s.companyId}/candidates/${a.candidateId}/cv/`)).toBe(true);
    const docs = await listCvDocuments(db, s, a.candidateId);
    expect(docs[0].filename).toBe("Ida CV.pdf");
    expect(docs[0].mime_type).toBe("application/pdf");
    const o = await openCvDocument(db, files, s, docs[0].id);
    expect(o?.size).toBe(pdf.byteLength);
    const logged = db.raw.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action = 'cv_opened'").get() as { n: number };
    expect(logged.n).toBe(1);
  });
  it("refuses files that are not PDF or Word, whatever their name says", async () => {
    const { testFiles } = await import("./files-shim");
    const { uploadCv } = await import("../src/lib/repo/documents");
    const files = testFiles();
    const s = await companyFor(db, "hr@example.se", "556100-0002");
    const j = (await createJob(db, s, job)) as { id: string };
    const a = (await addCandidateToJob(db, s, j.id, { name: "Ida Berg", email: "ida@example.se" })) as { candidateId: string };
    const r = await uploadCv(db, files, s, a.candidateId, { name: "cv.pdf", type: "application/pdf", bytes: new TextEncoder().encode("<html>") });
    expect(r).toEqual({ error: expect.stringContaining("PDF") });
    expect(files.store.size).toBe(0);
  });
  it("keeps one company's CVs away from another company", async () => {
    const { testFiles } = await import("./files-shim");
    const { uploadCv, openCvDocument, listCvDocuments } = await import("../src/lib/repo/documents");
    const files = testFiles();
    const a = await companyFor(db, "a@example.se", "556100-0003");
    const b = await companyFor(db, "b@example.se", "556100-0004");
    const j = (await createJob(db, a, job)) as { id: string };
    const c = (await addCandidateToJob(db, a, j.id, { name: "Ida Berg", email: "ida@example.se" })) as { candidateId: string };
    const r = (await uploadCv(db, files, a, c.candidateId, { name: "cv.pdf", type: "", bytes: pdf })) as { id: string };
    expect(await openCvDocument(db, files, b, r.id)).toBeNull();
    expect(await listCvDocuments(db, b, c.candidateId)).toEqual([]);
    expect(await uploadCv(db, files, b, c.candidateId, { name: "cv.pdf", type: "", bytes: pdf })).toEqual({ error: "Candidate not found." });
  });
});

describe("email delivery", () => {
  it("sends waiting mail through the provider, and keeps failures for retry", async () => {
    const { deliverOutbox, brevoMailer, MAX_ATTEMPTS } = await import("../src/lib/mail");
    await requestLoginLink(db, "a@example.se", BASE);
    const calls: { url: string; body: any; key: string }[] = [];
    let fail = true;
    const fakeFetch = (async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)), key: (init.headers as Record<string, string>)["api-key"] });
      return fail ? new Response("down", { status: 503 }) : new Response(JSON.stringify({ messageId: "<m1@brevo>" }), { status: 201 });
    }) as unknown as typeof fetch;
    const m = brevoMailer("k", { email: "no-reply@threeeyes.work", name: "Three Eyes" }, fakeFetch);
    expect(await deliverOutbox(db, m)).toBe(0);
    const failed = db.raw.prepare("SELECT attempts, last_error, sent_at FROM email_outbox").get() as { attempts: number; last_error: string; sent_at: string | null };
    expect(failed.attempts).toBe(1);
    expect(failed.last_error).toContain("503");
    fail = false;
    expect(await deliverOutbox(db, m)).toBe(1);
    expect(calls[1].url).toBe("https://api.brevo.com/v3/smtp/email");
    expect(calls[1].key).toBe("k");
    expect(calls[1].body.to).toEqual([{ email: "a@example.se" }]);
    expect(calls[1].body.textContent).toContain("/login/verify/?token=");
    expect(await deliverOutbox(db, m)).toBe(0);
    expect(MAX_ATTEMPTS).toBeGreaterThan(1);
  });
});

describe("workspaces", () => {
  it("lists every area a person can work in and switches only to their own companies", async () => {
    const { listAreas, switchCompany, createInternalWorkspace } = await import("../src/lib/repo/workspaces");
    const s = await companyFor(db, "owner@example.se", "556200-0001");
    const other = await companyFor(db, "other@example.se", "556200-0002");
    await expect(createInternalWorkspace(db, s.userId)).rejects.toThrow();
    db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, 'super_admin', ?)").run(s.userId, new Date().toISOString());
    const r = await createInternalWorkspace(db, s.userId);
    expect(r.created).toBe(true);
    expect((await createInternalWorkspace(db, s.userId)).created).toBe(false);
    const areas = await listAreas(db, s.userId);
    expect(areas.map((a) => a.kind).sort()).toEqual(["company", "desk", "internal"]);
    const { sessionId } = await signIn(db, "owner@example.se");
    await switchCompany(db, sessionId, s.userId, r.id);
    const sess = await (await import("../src/lib/repo/auth")).readSession(db, sessionId);
    expect(sess?.companyKind).toBe("internal");
    await expect(switchCompany(db, sessionId, s.userId, other.companyId)).rejects.toThrow();
  });
});

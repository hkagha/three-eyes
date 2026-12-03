import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { requestLoginLink, verifyLoginLink, readSession, endSession } from "../src/lib/repo/auth";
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

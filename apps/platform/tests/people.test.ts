import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob, listJobs, getJob } from "../src/lib/repo/jobs";
import { addCandidateToJob, listCandidates, getCandidate, moveStage, pipeline } from "../src/lib/repo/candidates";
import * as people from "../src/lib/repo/people";
import * as staff from "../src/lib/repo/staff";
import * as seal from "../src/lib/repo/seal";
import type { Scope } from "../src/lib/scope";

type T = ReturnType<typeof testDb>;
let db: T;
beforeEach(() => { db = testDb(); });
const B = "https://app.example";
async function signIn(email: string) { const { token } = await requestLoginLink(db, email, B); return (await verifyLoginLink(db, token))!; }
const tokenOf = (url: string) => decodeURIComponent(url.split("token=")[1]);
const job = { title: "Site manager", location: "Uppsala", employmentType: "full_time", workMode: "on_site", description: "" };

describe("invitations and job teams", () => {
  it("lets a recruiter and a hiring manager see only their own jobs and candidates", async () => {
    const { userId } = await signIn("admin@lindqvist.example");
    const c = (await createCompany(db, userId, { name: "Lindqvist AB", orgNumber: "559900-0001", country: "SE", adminName: "Maja" })) as { id: string };
    const admin: Scope = { userId, companyId: c.id, role: "admin" };
    const j1 = (await createJob(db, admin, job)) as { id: string };
    const j2 = (await createJob(db, admin, { ...job, title: "Cost estimator" })) as { id: string };
    const a1 = (await addCandidateToJob(db, admin, j1.id, { name: "Elin Sandgren", email: "elin@example.com" })) as { id: string; candidateId: string };
    const a2 = (await addCandidateToJob(db, admin, j2.id, { name: "Tomas Kivelä", email: "tomas@example.com" })) as { id: string; candidateId: string };

    // Hiring manager invited to job 1 only.
    const inv = (await people.inviteMember(db, admin, { email: "Oskar@Client.example", role: "hiring_manager", jobId: j1.id }, B, "Maja", "Lindqvist AB")) as { url: string };
    expect(inv.url).toContain("/invite/?token=");
    const mail = db.raw.prepare("SELECT to_address, subject FROM email_outbox WHERE to_address = 'oskar@client.example'").get() as { subject: string };
    expect(mail.subject).toContain("Lindqvist AB");
    const hm = await signIn("someone.else@client.example");
    expect(await people.acceptInvite(db, tokenOf(inv.url), hm.userId, "someone.else@client.example")).toMatchObject({ error: "wrong_email" });
    const oskar = await signIn("oskar@client.example");
    expect(await people.acceptInvite(db, tokenOf(inv.url), oskar.userId, "oskar@client.example")).toMatchObject({ ok: true, jobId: j1.id });
    expect(await people.acceptInvite(db, tokenOf(inv.url), oskar.userId, "oskar@client.example")).toMatchObject({ error: "invalid" });

    const hms: Scope = { userId: oskar.userId, companyId: c.id, role: "hiring_manager" };
    expect((await listJobs(db, hms)).map((j) => j.id)).toEqual([j1.id]);
    expect(await getJob(db, hms, j2.id)).toBeNull();
    expect(await pipeline(db, hms, j2.id)).toEqual([]);
    expect((await listCandidates(db, hms)).map((x) => x.id)).toEqual([a1.candidateId]);
    expect(await getCandidate(db, hms, a2.candidateId)).toBeNull();
    await expect(moveStage(db, hms, a1.id, "screening")).rejects.toThrow();

    // Recruiter can work their job but not another.
    const r = (await people.inviteMember(db, admin, { email: "rec@lindqvist.example", role: "recruiter", jobId: j2.id }, B, "Maja", "Lindqvist AB")) as { url: string };
    const rec = await signIn("rec@lindqvist.example");
    await people.acceptInvite(db, tokenOf(r.url), rec.userId, "rec@lindqvist.example");
    const rs: Scope = { userId: rec.userId, companyId: c.id, role: "recruiter" };
    expect(await moveStage(db, rs, a2.id, "screening")).toEqual({ ok: true });
    expect(await moveStage(db, rs, a1.id, "screening")).toEqual({ error: "Application not found." });
    // A recruiter's own new job is visible to them.
    const j3 = (await createJob(db, rs, { ...job, title: "Foreman" })) as { id: string };
    expect((await listJobs(db, rs)).map((j) => j.id).sort()).toEqual([j2.id, j3.id].sort());
    // Recruiter may bring a hiring manager into their own job, not invite an admin.
    await expect(people.inviteMember(db, rs, { email: "x@example.com", role: "admin" }, B, "R", "L")).rejects.toThrow();
    expect(await people.inviteMember(db, rs, { email: "hm2@example.com", role: "hiring_manager", jobId: j1.id }, B, "R", "L")).toHaveProperty("errors.jobId");

    // Team on a job; removing someone takes the job away from them.
    expect((await people.jobTeam(db, admin, j1.id)).map((m) => m.email).sort()).toEqual(["admin@lindqvist.example", "oskar@client.example"]);
    await people.removeFromJob(db, admin, j1.id, oskar.userId);
    expect(await listJobs(db, hms)).toEqual([]);
    // Only admins manage roles; you can't demote yourself.
    expect(await people.changeRole(db, admin, userId, "hr")).toHaveProperty("error");
    await expect(people.changeRole(db, rs, oskar.userId, "admin")).rejects.toThrow();
  });

  it("invites CV checkers, and limits one to assigned cases", async () => {
    const sa = await signIn("owner@threeeyes.example");
    db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, 'super_admin', ?)").run(sa.userId, new Date().toISOString());
    const st: seal.StaffScope = { userId: sa.userId, role: "super_admin" };
    const inv = (await staff.inviteStaff(db, st, "checker@threeeyes.example", "verifier", B, "Owner")) as { url: string };
    const ch = await signIn("checker@threeeyes.example");
    expect(await people.acceptInvite(db, tokenOf(inv.url), ch.userId, "checker@threeeyes.example")).toMatchObject({ ok: true, staff: true });
    const cs: seal.StaffScope = { userId: ch.userId, role: "verifier" };
    await expect(staff.listStaff(db, cs)).rejects.toThrow();
    // Two paid cases, one assigned to the checker.
    const js = await signIn("jobseeker@example.com");
    const o1 = await seal.createOrder(db, js.userId, { storageKey: "k1", filename: "cv.pdf", mime: "application/pdf", size: 1, priceMinor: 149000, currency: "SEK" });
    const o2 = await seal.createOrder(db, js.userId, { storageKey: "k2", filename: "cv.pdf", mime: "application/pdf", size: 1, priceMinor: 149000, currency: "SEK" });
    await seal.markPaid(db, o1); await seal.markPaid(db, o2);
    await seal.assignCase(db, st, o1, ch.userId);
    expect((await seal.listCases(db, cs, { status: "open" })).length).toBe(2);
    await staff.updateStaff(db, st, ch.userId, { caseScope: "assigned" });
    expect((await seal.listCases(db, cs, { status: "open" })).map((c) => c.id)).toEqual([o1]);
    expect(await seal.getCase(db, cs, o2)).toBeNull();
    await expect(seal.addSealLines(db, cs, o2, [{ kind: "other", title: "x" }])).rejects.toThrow();
    await expect(seal.assignCase(db, cs, o2, ch.userId)).rejects.toThrow();
    expect(await seal.getCase(db, cs, o1)).not.toBeNull();
    expect(await staff.updateStaff(db, st, sa.userId, { role: "verifier" })).toHaveProperty("error");
  });
});

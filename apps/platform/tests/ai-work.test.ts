import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob } from "../src/lib/repo/jobs";
import { addCandidateToJob, addLines } from "../src/lib/repo/candidates";
import * as settings from "../src/lib/repo/settings";
import * as work from "../src/lib/repo/ai-work";
import { deleteCandidate } from "../src/lib/repo/retention";
import { researchInstructions } from "../src/lib/ai/prompt";
import { checkBaseUrl } from "../src/lib/ai/providers";
import type { Scope } from "../src/lib/scope";
import type { AiDeps } from "../src/lib/repo/ai-work";

let db: ReturnType<typeof testDb>;
beforeEach(() => { db = testDb(); });
const B = "https://app.example";
const APP_KEY = btoa(String.fromCharCode(...new Uint8Array(32).map((_, i) => i * 7)));
const KEY = "fictional-key-0123456789abcdef";
const base = { intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6, ai_reading: true, ai_model: "", recruiters_see_bank: true };

async function setup(country = "SE") {
  const { token } = await requestLoginLink(db, `admin-${country}@example.com`, B);
  const { userId } = (await verifyLoginLink(db, token))!;
  const c = (await createCompany(db, userId, { name: "Fiktiv Bygg AB", orgNumber: `5599${country === "SE" ? "00" : "11"}-0001`, country, adminName: "Ida" })) as { id: string };
  const admin: Scope = { userId, companyId: c.id, role: "admin" };
  const j = (await createJob(db, admin, { title: "Logistics analyst", location: "Gothenburg", employmentType: "full_time", workMode: "on_site", description: "" })) as { id: string };
  const cand = (await addCandidateToJob(db, admin, j.id, { name: "Johanna Lund", email: "j.lund@example.com" })) as { candidateId: string };
  await addLines(db, admin, cand.candidateId, [
    { kind: "experience", title: "Logistics analyst", organisation: "Example Logistics AB", period: "2021–2026" },
    { kind: "education", title: "BSc Supply Chain", organisation: "Example University", period: "2014–2017" },
  ]);
  return { admin, candidateId: cand.candidateId };
}

const fakeAi = (calls: { scope?: unknown }[] = []): AiDeps => ({
  analyse: async () => ({ summary: "Six years in logistics.", years_experience: 6, seniority: "mid", highest_education: "BSc", average_tenure_months: 30, gaps: [], industries: ["Logistics"], suggested_titles: ["Planner"], flags: [{ line: 1, reason: "Dates overlap", severity: "low", question: "Were both full time?" }] }),
  research: async (_cfg, _cv, scope) => {
    calls.push({ scope });
    return {
      profile_summary: "A logistics professional in Gothenburg.", searched: ["Johanna Lund Example Logistics"],
      findings: [{ line: 1, verdict: "supported", explanation: "Listed on the company's team page.", sources: [{ url: "https://example.com/team", title: "Team" }] }, { line: 2, verdict: "not_found", explanation: "", sources: [] }],
      profile: [{ topic: "companies", finding: "Board member of a fictional housing association.", concern: false, sources: [] }], allSources: [],
    };
  },
});

async function connect(admin: Scope, extra: Partial<settings.SettingsInput> = {}) {
  return settings.saveSettings(db, admin, { ...base, ai_provider: "openai", ai_region: "eu", ai_key: KEY, ai_analysis: true, ai_research: true, ...extra }, APP_KEY);
}

describe("AI settings", () => {
  it("needs an admin's acceptance before data leaves the EU, and records it", async () => {
    const { admin } = await setup();
    expect(await connect(admin, { ai_provider: "anthropic", ai_region: "global" })).toMatchObject({ errors: { ai_region_ack: expect.any(String) } });
    expect(await connect(admin, { ai_provider: "anthropic", ai_region: "global", ai_region_ack: true })).toEqual({ ok: true });
    expect(await settings.aiConfig(db, admin.companyId, APP_KEY, "research")).toMatchObject({ provider: "anthropic", base: "https://api.anthropic.com", model: "claude-opus-5-5" });
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action = 'ai_region_acknowledged'").get()).toEqual({ n: 1 });
    // An EU region needs no acceptance; online checks need a region with web search.
    expect(await connect(admin, { ai_provider: "mistral", ai_region: "eu" })).toMatchObject({ errors: { ai_research: expect.any(String) } });
    expect(await connect(admin)).toEqual({ ok: true });
    expect(await settings.aiConfig(db, admin.companyId, APP_KEY, "analyse")).toMatchObject({ base: "https://eu.api.openai.com", model: "gpt-5" });
  });
  it("accepts only public https endpoints", () => {
    expect(checkBaseUrl("https://api.example.eu/v1/")).toBe("https://api.example.eu/v1");
    for (const bad of ["http://api.example.eu", "https://localhost", "https://10.0.0.1", "https://user:pw@api.example.eu", "https://api.example.eu:8443", "https://internal"]) expect(checkBaseUrl(bad)).toBeNull();
  });
  it("records who changes a due diligence limit", async () => {
    const { admin } = await setup();
    await connect(admin, { dd_criminal: true, dd_skip_notice: true });
    expect(await settings.ddChoices(db, admin.companyId)).toMatchObject({ full: true, criminal: true, skipNotice: true, privateLife: false });
    const rows = db.raw.prepare("SELECT detail FROM audit_log WHERE action = 'due_diligence_limit_changed'").all() as { detail: string }[];
    expect(rows.map((r) => JSON.parse(r.detail).setting).sort()).toEqual(["dd_criminal", "dd_skip_notice"]);
  });
});

describe("analysis and due diligence", () => {
  it("analyses, checks online, logs, notifies and lets a person review", async () => {
    const { admin, candidateId } = await setup();
    await connect(admin);
    expect(await work.queueWork(db, admin, [candidateId], "analyse", B, APP_KEY)).toMatchObject({ queued: 1 });
    expect(await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY)).toMatchObject({ queued: 1 });
    expect(await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY)).toMatchObject({ queued: 0, skipped: 1 });
    const calls: { scope?: unknown }[] = [];
    expect(await work.processNext(db, APP_KEY, fakeAi(calls))).toMatchObject({ status: "done" });
    expect(await work.processNext(db, APP_KEY, fakeAi(calls))).toMatchObject({ status: "done" });
    expect(await work.processNext(db, APP_KEY, fakeAi(calls))).toBeNull();
    expect(calls[0].scope).toEqual({ full: true, criminal: false, privateLife: false });

    const d = (await work.candidateAi(db, admin, candidateId))!;
    expect(d.analysis).toMatchObject({ years_experience: 6, seniority: "mid" });
    expect(d.analysis!.flags[0].line_id).toBeTruthy();
    expect(d.report!.findings.map((f) => f.verdict)).toEqual(["supported", "not_found"]);
    expect(d.report!.profile[0]).toMatchObject({ topic: "companies" });
    expect(d.report!.notice_sent_at).toBeTruthy();
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM email_outbox WHERE to_address = 'j.lund@example.com' AND subject LIKE '%checked your CV%'").get()).toEqual({ n: 1 });
    expect(db.raw.prepare("SELECT task, status FROM ai_operations ORDER BY task").all()).toEqual([{ task: "analyse", status: "ok" }, { task: "research", status: "ok" }]);

    expect(await work.reviewFinding(db, admin, d.report!.findings[0].id, "accepted")).toBe(true);
    expect((await work.candidateAi(db, admin, candidateId))!.report!.findings[0].review).toBe("accepted");
    expect((await work.ddStates(db, admin.companyId, [candidateId])).get(candidateId)!.verdicts).toEqual({ supported: 1, not_found: 1 });
  });

  it("waits for approval in Finland, unless the company switched that off", async () => {
    const { admin, candidateId } = await setup("FI");
    await connect(admin);
    expect(await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY)).toMatchObject({ queued: 0, waiting: 1 });
    expect(await work.processNext(db, APP_KEY, fakeAi())).toBeNull();
    const mail = db.raw.prepare("SELECT body_text FROM email_outbox WHERE subject LIKE '%approval%'").get() as { body_text: string };
    const token = mail.body_text.match(/approve\/\?t=([\w-]+)/)![1];
    expect(await work.approveSearch(db, token, "203.0.113.9")).toMatchObject({ candidate: "Johanna Lund" });
    expect(await work.processNext(db, APP_KEY, fakeAi())).toMatchObject({ status: "done" });

    await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY);
    expect(await work.processNext(db, APP_KEY, fakeAi())).toMatchObject({ status: "done" }); // approval is kept
  });

  it("skips the approval and the notice when the company chose to", async () => {
    const { admin, candidateId } = await setup("FI");
    await connect(admin, { dd_skip_approval: true, dd_skip_notice: true });
    expect(await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY)).toMatchObject({ queued: 1, waiting: 0 });
    await work.processNext(db, APP_KEY, fakeAi());
    expect((await work.candidateAi(db, admin, candidateId))!.report!.notice_sent_at).toBeNull();
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM email_outbox WHERE subject LIKE '%checked your CV%'").get()).toEqual({ n: 0 });
  });

  it("keeps the excluded categories in every prompt, and the rest optional", () => {
    const narrow = researchInstructions({ full: true, criminal: false, privateLife: false });
    const wide = researchInstructions({ full: true, criminal: true, privateLife: true });
    for (const p of [narrow, wide]) expect(p).toContain("sexual orientation");
    expect(narrow).toContain("criminal convictions, offences");
    expect(wide).not.toContain("criminal convictions, offences, police");
    expect(wide).toContain("including personal posts");
  });

  it("does nothing without a connected AI, and deletes everything with the candidate", async () => {
    const { admin, candidateId } = await setup();
    expect(await work.queueWork(db, admin, [candidateId], "analyse", B, APP_KEY)).toMatchObject({ error: expect.any(String) });
    await connect(admin);
    await work.queueWork(db, admin, [candidateId], "research", B, APP_KEY);
    await work.processNext(db, APP_KEY, fakeAi());
    await deleteCandidate(db, testFiles(), admin.companyId, candidateId, "test");
    for (const t of ["dd_findings", "dd_reports", "ai_jobs"]) expect(db.raw.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get()).toEqual({ n: 0 });
    expect(db.raw.prepare("SELECT candidate_id, output FROM ai_operations").get()).toEqual({ candidate_id: null, output: null });
  });
});

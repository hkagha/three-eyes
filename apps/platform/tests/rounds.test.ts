import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob, setJobStatus } from "../src/lib/repo/jobs";
import { deleteCandidate } from "../src/lib/repo/retention";
import { answersText } from "../src/lib/repo/ai-work";
import { suggestQuestions } from "../src/lib/question-suggestions";
import * as careers from "../src/lib/repo/careers";
import * as portal from "../src/lib/repo/portal";
import * as seal from "../src/lib/repo/seal";
import * as SQ from "../src/lib/repo/seal-questions";
import type { Scope } from "../src/lib/scope";

let db: ReturnType<typeof testDb>;
let files: ReturnType<typeof testFiles>;
beforeEach(() => { db = testDb(); files = testFiles(); });
const B = "https://app.example";
const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const lastMail = (to: string) => db.raw.prepare("SELECT subject, body_text FROM email_outbox WHERE to_address = ? ORDER BY rowid DESC LIMIT 1").get(to) as { subject: string; body_text: string };

async function user(email: string, name: string) {
  const { token } = await requestLoginLink(db, email, B);
  const { userId } = (await verifyLoginLink(db, token))!;
  db.raw.prepare("UPDATE users SET name = ? WHERE id = ?").run(name, userId);
  return userId;
}
async function candidate() {
  const userId = await user("admin@example.com", "Ida");
  const c = (await createCompany(db, userId, { name: "Fiktiv Bygg AB", orgNumber: "559900-0001", country: "SE", adminName: "Ida" })) as { id: string };
  const admin: Scope = { userId, companyId: c.id, role: "admin" };
  const j = (await createJob(db, admin, { title: "Site manager", location: "Uppsala", employmentType: "full_time", workMode: "on_site", description: "Lead our sites." })) as { id: string };
  await setJobStatus(db, admin, j.id, "published");
  const company = (await careers.companyBySlug(db, (await careers.careers(db, c.id)).slug))!;
  const { candidateId } = (await careers.apply(db, files, company, j.id, {
    name: "Johanna Lund", email: "j.lund@example.com", phone: "", location: "Uppsala", coverLetter: "", answers: {}, keepInBank: true,
    cv: { name: "cv.pdf", bytes: PDF, text: "Johanna Lund\nForklift licence A and B, 2014" },
  }, B)) as { candidateId: string };
  return { admin, candidateId };
}

describe("question rounds with documents", () => {
  it("sends the HR manager's own message, numbers the rounds and takes documents with answers", async () => {
    const { admin, candidateId } = await candidate();
    await portal.addClarification(db, admin, candidateId, "Could you send a copy of your forklift licence?", undefined, { wantsDocument: true, origin: "online" });
    const next = (await portal.nextRound(db, admin, candidateId))!;
    expect(next).toMatchObject({ round: 1, drafts: 1 });
    expect(next.message).toContain("A document such as a certificate");
    expect(await portal.sendClarifications(db, admin, candidateId, B, "Hello Johanna,\n\nOne thing from us.\n\nIda")).toEqual({ ok: true });
    const mail = lastMail("j.lund@example.com");
    expect(mail.body_text).toMatch(/^Hello Johanna,\n\nOne thing from us\.\n\nIda\n\nAnswer on your page:\nhttps:\/\/app\.example\/candidate\/\?t=/);
    let p = (await portal.portal(db, /t=([\w-]+)/.exec(mail.body_text)![1]))!;
    expect(p.questions[0]).toMatchObject({ wants_document: 1, round: 1 });

    expect(await portal.answerQuestion(db, files, p, p.questions[0].id, "", { name: "notes.txt", bytes: new Uint8Array([1, 2, 3]) })).toMatchObject({ error: expect.stringContaining("can't be added") });
    expect(await portal.answerQuestion(db, files, p, p.questions[0].id, "", undefined)).toMatchObject({ error: expect.any(String) });
    expect(await portal.answerQuestion(db, files, p, p.questions[0].id, "Here it is.", { name: "licence.png", bytes: PNG, text: "" })).toEqual({ ok: true });
    p = (await portal.portal(db, p.token))!;
    expect(await portal.answerQuestion(db, files, p, p.questions[0].id, "And the renewal.", { name: "renewal.pdf", bytes: PDF, text: "Forklift licence renewed 2025, number 12345" })).toEqual({ ok: true });

    const [q] = await portal.clarifications(db, admin, candidateId);
    expect(q).toMatchObject({ status: "answered", answer: "Here it is.\n\nAnd the renewal.", round: 1, origin: "online" });
    expect(q.files.map((f) => f.filename)).toEqual(["licence.png", "renewal.pdf"]);
    expect((await portal.openClarificationFile(db, files, admin, q.files[0].id))?.mime_type).toBe("image/png");
    expect(await answersText(db, admin.companyId, candidateId)).toContain("number 12345");

    // A further round continues the numbering.
    await portal.addClarification(db, admin, candidateId, "Who issued the renewal?");
    expect((await portal.nextRound(db, admin, candidateId))!.message).toContain("one more question");
    await portal.sendClarifications(db, admin, candidateId, B);
    expect((await portal.rounds(db, admin, candidateId)).map((r) => r.round)).toEqual([1, 2]);
    expect((await portal.clarifications(db, admin, candidateId))[1].round).toBe(2);

    // Deleting the candidate removes the documents too.
    await deleteCandidate(db, files, admin.companyId, candidateId, "test");
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM clarification_files").get()).toEqual({ n: 0 });
    expect(files.store.size).toBe(0);
  });

  it("suggests questions from the online check's unclear findings and the analysis flags", () => {
    const ai = {
      analysis: { flags: [{ line: 1, line_id: null, reason: "Dates overlap", severity: "low", question: "Did the roles overlap?" }] },
      report: { findings: [
        { id: "f1", line_id: "l1", statement: "Forklift licence A and B", verdict: "not_found", explanation: "Nothing public.", sources: [], review: "pending" },
        { id: "f2", line_id: "l2", statement: "Site manager", verdict: "supported", explanation: "", sources: [], review: "pending" },
        { id: "f3", line_id: "l3", statement: "MSc", verdict: "contradicted", explanation: "Other years.", sources: [], review: "dismissed" },
      ] },
    } as unknown as Parameters<typeof suggestQuestions>[0];
    const s = suggestQuestions(ai, [{ id: "l1" }]);
    expect(s).toHaveLength(2);
    expect(s[0]).toMatchObject({ origin: "online", wantsDocument: true, lineId: "l1" });
    expect(s[0].question).toContain('"Forklift licence A and B"');
    expect(s[1]).toMatchObject({ origin: "analysis", question: "Did the roles overlap?", lineId: "l1" });
  });
});

describe("CV seal questions and references", () => {
  it("pauses the clock while the jobseeker answers, takes documents and references, and resumes", async () => {
    const js = await user("elin@example.com", "Elin Sandgren");
    const vId = await user("v1@threeeyes.example", "Vera Lund");
    db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, 'verifier', ?)").run(vId, new Date().toISOString());
    const v: seal.StaffScope = { userId: vId, role: "verifier" };
    const id = await seal.createOrder(db, js, { storageKey: "seal/x/cv", filename: "cv.pdf", mime: "application/pdf", size: 100, priceMinor: 149000, currency: "SEK" });
    await seal.markPaid(db, id);
    await seal.assignCase(db, v, id, vId);
    await seal.addSealLines(db, v, id, [{ kind: "education", title: "BSc Economics", organisation: "Example University", period: "2014–2017" }]);
    const [line] = (await seal.getCase(db, v, id))!.lines;

    expect(await SQ.sendSealRound(db, v, id, B)).toMatchObject({ error: expect.any(String) });
    await SQ.addSealQuestion(db, v, id, "Could you send your diploma?", line.id, true);
    expect(await SQ.sendSealRound(db, v, id, B)).toEqual({ ok: true });
    expect(db.raw.prepare("SELECT status, due_on FROM seal_orders WHERE id = ?").get(id)).toEqual({ status: "waiting_jobseeker", due_on: null });
    const mail = lastMail("elin@example.com");
    expect(mail.subject).toBe("A question about your CV seal");
    let p = (await SQ.sealPortal(db, /\/seal\/\?t=([\w-]+)/.exec(mail.body_text)![1]))!;
    expect(p.questions).toMatchObject([{ question: "Could you send your diploma?", wants_document: 1, line: "BSc Economics" }]);

    expect(await SQ.addReference(db, p, { name: "Karin Ek", relation: "", organisation: "", email: "", phone: "" })).toMatchObject({ error: expect.stringContaining("email address or a phone") });
    expect(await SQ.addReference(db, p, { name: "Karin Ek", relation: "Thesis supervisor", organisation: "Example University", email: "karin@example.edu", phone: "", lineId: line.id })).toEqual({ ok: true });

    expect(await SQ.answerSealQuestion(db, files, p, p.questions[0].id, "Attached.", { name: "diploma.pdf", bytes: PDF, text: "Bachelor of Science in Economics" })).toEqual({ ok: true });
    const o = db.raw.prepare("SELECT status, due_on FROM seal_orders WHERE id = ?").get(id) as { status: string; due_on: string | null };
    expect(o.status).toBe("human_checks");
    expect(o.due_on).not.toBeNull();
    expect(lastMail("v1@threeeyes.example").subject).toBe("Answers in for a CV seal case");

    const cq = await SQ.caseQuestions(db, v, id);
    expect(cq.questions[0]).toMatchObject({ status: "answered", answer: "Attached.", round: 1 });
    expect(cq.questions[0].files[0]).toMatchObject({ filename: "diploma.pdf", mime_type: "application/pdf" });
    expect(cq.references).toMatchObject([{ name: "Karin Ek", relation: "Thesis supervisor", line: "BSc Economics", email: "karin@example.edu" }]);
    expect(await SQ.openSealFile(db, v, cq.questions[0].files[0].id)).toMatchObject({ filename: "diploma.pdf" });

    // A second round says so, and a finished case takes nothing more.
    await SQ.addSealQuestion(db, v, id, "What was the title of your thesis?");
    expect((await SQ.nextSealRound(db, id))!).toMatchObject({ round: 2 });
    db.raw.prepare("UPDATE seal_orders SET status = 'revoked' WHERE id = ?").run(id);
    p = (await SQ.sealPortal(db, p.token))!;
    expect(await SQ.addReference(db, p, { name: "X Y", relation: "", organisation: "", email: "x@example.com", phone: "" })).toMatchObject({ error: expect.any(String) });
  });
});

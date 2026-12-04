import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import * as seal from "../src/lib/repo/seal";
import * as orders from "../src/lib/repo/seal-orders";

type T = ReturnType<typeof testDb>;
let db: T;
let files: ReturnType<typeof testFiles>;
beforeEach(() => { db = testDb(); files = testFiles(); });
const O = "https://app.example";
const PDF = new TextEncoder().encode("%PDF-1.4 test cv");

async function user(email: string) {
  const { token } = await requestLoginLink(db, email, O);
  const { userId } = (await verifyLoginLink(db, token))!;
  return { id: userId, email, name: null as string | null };
}
async function verifier(email: string): Promise<seal.StaffScope> {
  const u = await user(email);
  db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, 'verifier', ?)").run(u.id, new Date().toISOString());
  return { userId: u.id, role: "verifier" };
}
const mails = (to: string) => (db.raw.prepare("SELECT subject, body_text FROM email_outbox WHERE to_address = ? ORDER BY created_at").all(to) as { subject: string; body_text: string }[]);

describe("ordering a CV seal", () => {
  it("checks the form: name, CV type, language and the immediate-start consent", async () => {
    const js = await user("elin@example.com");
    const r = await orders.placeOrder(db, files, js, { name: "", language: "xx", consent: false, cv: { name: "cv.txt", bytes: new TextEncoder().encode("plain text") } }, O);
    expect(Object.keys((r as { errors: object }).errors).sort()).toEqual(["consent", "cv", "language", "name"]);
  });
  it("starts work at once during the pilot, stores the CV and consent, and tells the jobseeker and the desk", async () => {
    const v = await verifier("v1@threeeyes.example");
    const js = await user("elin@example.com");
    const r = await orders.placeOrder(db, files, js, { name: "Elin Sandgren", language: "sv", consent: true, cv: { name: "Elin CV.pdf", bytes: PDF } }, O) as { id: string };
    const o = db.raw.prepare("SELECT status, price_minor, payment, paid_at, due_on, cv_language, cv_storage_key, start_consent_text FROM seal_orders WHERE id = ?").get(r.id) as Record<string, string | number>;
    expect(o).toMatchObject({ status: "ai_check", price_minor: 0, payment: "pilot_free", cv_language: "sv", start_consent_text: orders.START_CONSENT });
    expect(o.paid_at).toBeTruthy();
    expect(o.due_on).toBeTruthy();
    expect(await files.get(o.cv_storage_key as string)).not.toBeNull();
    expect((db.raw.prepare("SELECT name FROM users WHERE id = ?").get(js.id) as { name: string }).name).toBe("Elin Sandgren");
    expect(mails("elin@example.com").map((m) => m.subject)).toContain("We've received your CV seal order");
    expect(mails("v1@threeeyes.example").some((m) => m.body_text.includes(`/staff/cases/${r.id}/`))).toBe(true);
    expect((await seal.listCases(db, v, { status: "open" }))[0].id).toBe(r.id);
    // One case at a time.
    expect(await orders.placeOrder(db, files, js, { name: "Elin Sandgren", language: "sv", consent: true, cv: { name: "cv.pdf", bytes: PDF } }, O)).toHaveProperty("errors.form");
  });
  it("lets the jobseeker answer the draft: remove a line, ask for a recheck, then accept", async () => {
    const v = await verifier("v1@threeeyes.example");
    const js = await user("elin@example.com");
    const other = await user("someone@example.com");
    const { id } = await orders.placeOrder(db, files, js, { name: "Elin Sandgren", language: "en", consent: true, cv: { name: "cv.pdf", bytes: PDF } }, O) as { id: string };
    await seal.assignCase(db, v, id, v.userId);
    await seal.addSealLines(db, v, id, [{ kind: "education", title: "MSc Civil Engineering" }, { kind: "language", title: "German, fluent" }, { kind: "other", title: "Driving licence" }]);
    const [a, b, c] = (db.raw.prepare("SELECT id FROM seal_lines ORDER BY position").all() as { id: string }[]).map((x) => x.id);
    await seal.moveCase(db, v, id, "human_checks");
    await seal.decideLine(db, v, a, { status: "verified", method: "registry", finding: "Found in the degree register." });
    await seal.decideLine(db, v, b, { status: "not_verified", method: "", finding: "No certificate." });
    await seal.decideLine(db, v, c, { status: "not_verified", method: "", finding: "Not provided." });
    expect(await seal.moveCase(db, v, id, "draft_review")).toEqual({ ok: true });
    expect(mails("elin@example.com").map((m) => m.subject)).toContain("Your CV seal draft is ready");

    // Nobody else can see or act on the draft.
    expect(await orders.draftLines(db, other.id, id)).toBeNull();
    expect(await orders.acceptDraft(db, other.id, id, O)).toHaveProperty("error");

    expect(await orders.removeLine(db, js.id, id, c)).toEqual({ ok: true });
    expect((await orders.draftLines(db, js.id, id))!.map((l) => l.title)).toEqual(["MSc Civil Engineering", "German, fluent"]);

    expect(await orders.correctLine(db, js.id, id, b, "I have a Goethe C1 certificate, attached on my page.", O)).toEqual({ ok: true });
    const back = db.raw.prepare("SELECT status FROM seal_orders").get() as { status: string };
    expect(back.status).toBe("human_checks");
    expect((db.raw.prepare("SELECT status FROM seal_lines WHERE id = ?").get(b) as { status: string }).status).toBe("unchecked");
    expect(mails("v1@threeeyes.example").map((m) => m.subject)).toContain("Correction asked on a CV seal draft");
    expect((await orders.draftRequests(db, id)).map((r) => r.kind).sort()).toEqual(["correct", "remove"]);

    await seal.decideLine(db, v, b, { status: "verified", method: "document", finding: "Goethe-Institut confirmed the C1 certificate." });
    await seal.moveCase(db, v, id, "draft_review");
    expect(await orders.acceptDraft(db, js.id, id, O)).toEqual({ ok: true });
    const r = await seal.issueReport(db, v, id) as { code: string };
    expect(r.code).toBeTruthy();
    expect(mails("elin@example.com").some((m) => m.subject === "Your CV seal report is ready" && m.body_text.includes(r.code))).toBe(true);

    // The removed line is left out of the report, for the jobseeker and for employers.
    const mine = await orders.myReport(db, js.id, id);
    expect(mine!.code).toBe(r.code);
    expect(mine!.lines.map((l) => l.title)).toEqual(["MSc Civil Engineering", "German, fluent"]);
    expect(await orders.myReport(db, other.id, id)).toBeNull();
  });
  it("gives the owner a fresh link to answer questions, and nobody else", async () => {
    const js = await user("elin@example.com");
    const other = await user("someone@example.com");
    const { id } = await orders.placeOrder(db, files, js, { name: "Elin Sandgren", language: "en", consent: true, cv: { name: "cv.pdf", bytes: PDF } }, O) as { id: string };
    expect(await orders.questionsLink(db, js.id, id)).toMatch(/^\/seal\/\?t=/);
    expect(await orders.questionsLink(db, other.id, id)).toBeNull();
    expect(await orders.myOrders(db, js.id)).toHaveLength(1);
    expect(await orders.myOrders(db, other.id)).toHaveLength(0);
  });
});

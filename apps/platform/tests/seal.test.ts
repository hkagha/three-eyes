import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import * as seal from "../src/lib/repo/seal";
import { acceptDraft } from "../src/lib/repo/seal-orders";

type T = ReturnType<typeof testDb>;
let db: T;
beforeEach(() => { db = testDb(); });

async function user(email: string, name: string) {
  const { token } = await requestLoginLink(db, email, "https://app.example");
  const { userId } = (await verifyLoginLink(db, token))!;
  db.raw.prepare("UPDATE users SET name = ? WHERE id = ?").run(name, userId);
  return userId;
}
async function staff(email: string, name: string, role: seal.StaffRole = "verifier"): Promise<seal.StaffScope> {
  const userId = await user(email, name);
  db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, ?, ?)").run(userId, role, new Date().toISOString());
  return { userId, role };
}
async function paidCase() {
  const js = await user("elin@example.com", "Elin Sandgren");
  const id = await seal.createOrder(db, js, { storageKey: "seal/x/cv", filename: "cv.pdf", mime: "application/pdf", size: 100, priceMinor: 149000, currency: "SEK" });
  expect(await seal.markPaid(db, id)).toBe(true);
  return { js, id };
}
const lineIds = (id: string) => (db.raw.prepare("SELECT id FROM seal_lines WHERE order_id = ? ORDER BY position").all(id) as { id: string }[]).map((r) => r.id);

describe("CV seal cases", () => {
  it("starts the 10-working-day clock on payment and lists the case in the queue", async () => {
    const v = await staff("v1@threeeyes.example", "Vera Lund");
    const { id } = await paidCase();
    const [row] = await seal.listCases(db, v, { status: "open" });
    expect(row.id).toBe(id);
    expect(row.status).toBe("ai_check");
    expect(row.due_on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(await seal.markPaid(db, id)).toBe(false);
  });
  it("counts working days, skipping weekends", () => {
    expect(seal.addWorkingDays("2026-12-04T10:00:00.000Z", 1)).toBe("2026-12-07"); // Friday → Monday
    expect(seal.addWorkingDays("2026-12-01T10:00:00.000Z", 10)).toBe("2026-12-15");
  });
  it("pauses the clock while waiting for the jobseeker and restarts it after", async () => {
    const v = await staff("v1@threeeyes.example", "Vera Lund");
    const { id } = await paidCase();
    await seal.moveCase(db, v, id, "waiting_jobseeker");
    expect((db.raw.prepare("SELECT due_on FROM seal_orders").get() as { due_on: string | null }).due_on).toBeNull();
    await seal.moveCase(db, v, id, "human_checks");
    expect((db.raw.prepare("SELECT due_on FROM seal_orders").get() as { due_on: string | null }).due_on).not.toBeNull();
    expect(await seal.moveCase(db, v, id, "ai_check")).toEqual({ error: expect.any(String) });
  });
  it("holds a phone-only Verified for a different verifier, then issues with a 36-month code", async () => {
    const v1 = await staff("v1@threeeyes.example", "Vera Lund");
    const v2 = await staff("v2@threeeyes.example", "Jonas Ek");
    const { js, id } = await paidCase();
    await seal.addSealLines(db, v1, id, [{ kind: "experience", title: "Site manager", organisation: "Norrström Bygg AB" }, { kind: "language", title: "English, fluent" }]);
    const [a, b] = lineIds(id);
    await seal.moveCase(db, v1, id, "human_checks");
    expect(await seal.decideLine(db, v1, a, { status: "verified", method: "", finding: "x" })).toEqual({ error: expect.any(String) });
    expect(await seal.logContact(db, v1, a, { contactedOn: "2026-12-02", channel: "call", organisation: "Norrström Bygg AB", contactRole: "HR manager", outcome: "confirmed", summary: "Confirmed title and dates.", consentToShow: false, name: "Kept out" })).toHaveProperty("id");
    expect((await seal.decideLine(db, v1, a, { status: "verified", method: "call", finding: "Employer HR confirmed title and dates by phone." })).needsSecond).toBe(true);
    await seal.decideLine(db, v1, b, { status: "not_verified", method: "", finding: "No language certificate was provided." });
    expect(await seal.moveCase(db, v1, id, "draft_review")).toEqual({ error: expect.stringContaining("second verifier") });
    expect(await seal.approveLine(db, v1, a)).toEqual({ error: expect.stringContaining("different verifier") });
    expect(await seal.approveLine(db, v2, a)).toEqual({ ok: true });
    expect(await seal.issueReport(db, v1, id)).toEqual({ error: expect.any(String) });
    expect(await seal.moveCase(db, v1, id, "draft_review")).toEqual({ ok: true });
    expect(await seal.issueReport(db, v1, id)).toEqual({ error: expect.stringContaining("accepted the draft") });
    expect(await acceptDraft(db, js, id, "https://app.example")).toEqual({ ok: true });
    const r = await seal.issueReport(db, v1, id) as { number: string; code: string };
    expect(r.code).toMatch(/^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
    const o = db.raw.prepare("SELECT issued_at, expires_at FROM seal_orders").get() as { issued_at: string; expires_at: string };
    expect(Number(o.expires_at.slice(0, 4)) - Number(o.issued_at.slice(0, 4))).toBe(3);
    expect(await seal.decideLine(db, v1, b, { status: "unchecked", method: "", finding: "" }).catch((e) => e.name)).toBe("Forbidden");
    // Contact without consent keeps no personal details.
    expect((db.raw.prepare("SELECT contact_name FROM seal_contacts").get() as { contact_name: string | null }).contact_name).toBeNull();

    // Employer: work email required, then sees the report, and the view is logged for the jobseeker.
    const gm = await user("someone@gmail.com", "Someone");
    expect(await seal.registerEmployer(db, gm, "someone@gmail.com", { companyName: "Ek & Söner AB", orgNumber: "559911-1111", country: "SE", hiringFor: "Site manager" })).toHaveProperty("errors.email");
    const emp = await user("hr@eksoner.example", "Karin Ek");
    expect(await seal.registerEmployer(db, emp, "hr@eksoner.example", { companyName: "Ek & Söner AB", orgNumber: "559911-1111", country: "SE", hiringFor: "Site manager" })).toEqual({ ok: true });
    const view = await seal.viewReport(db, emp, r.code.toLowerCase().replace(/-/g, " "));
    expect(view.state).toBe("valid");
    expect(view.report!.lines.map((l) => l.status)).toEqual(["verified", "not_verified"]);
    expect(view.report!.lines[0].contacts[0].name).toBeNull();
    expect(await seal.reportViews(db, js, id)).toHaveLength(1);
    expect(await seal.reportViews(db, emp, id)).toHaveLength(0);

    // Replacing the code: not within a month; when allowed, the old code stops working.
    expect(await seal.replaceCode(db, js, id)).toHaveProperty("nextAllowed");
    db.raw.exec("UPDATE report_codes SET created_at = '2026-01-01T00:00:00.000Z'");
    const n = (await seal.replaceCode(db, js, id)) as { code: string };
    expect((await seal.codeState(db, r.code)).state).toBe("replaced");
    expect((await seal.codeState(db, n.code)).state).toBe("valid");
  });
  it("lets only a super admin revoke, and shows revoked on lookup", async () => {
    const v1 = await staff("v1@threeeyes.example", "Vera Lund");
    const v2 = await staff("v2@threeeyes.example", "Jonas Ek");
    const sa = await staff("sa@threeeyes.example", "Admin", "super_admin");
    const { js, id } = await paidCase();
    await seal.addSealLines(db, v1, id, [{ kind: "education", title: "MSc Civil Engineering" }]);
    await seal.moveCase(db, v1, id, "human_checks");
    await seal.decideLine(db, v2, lineIds(id)[0], { status: "verified", method: "registry", finding: "Degree found in the national degree register." });
    await seal.moveCase(db, v1, id, "draft_review");
    await acceptDraft(db, js, id, "https://app.example");
    const { code } = (await seal.issueReport(db, v1, id)) as { code: string };
    await expect(seal.revokeReport(db, v1, id, "Forged diploma found later.")).rejects.toThrow();
    expect(await seal.revokeReport(db, sa, id, "Forged diploma found later.")).toEqual({ ok: true });
    expect((await seal.codeState(db, code)).state).toBe("revoked");
  });
  it("reads codes forgivingly and rejects nonsense", () => {
    expect(seal.normaliseCode("abcd efgh jk0o")).toBe("ABCD-EFGH-JK00");
    expect(seal.normaliseCode("1234")).toBeNull();
  });
});

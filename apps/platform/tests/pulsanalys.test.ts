import { describe, it, expect, beforeEach } from "vitest";
import { testDb } from "./d1-shim";
import { testFiles } from "./files-shim";
import { requestLoginLink, verifyLoginLink } from "../src/lib/repo/auth";
import { createCompany } from "../src/lib/repo/companies";
import { createJob } from "../src/lib/repo/jobs";
import { addCandidateToJob } from "../src/lib/repo/candidates";
import { deleteCandidate } from "../src/lib/repo/retention";
import * as pa from "../src/lib/repo/pulsanalys";
import type { Scope } from "../src/lib/scope";

let db: ReturnType<typeof testDb>;
beforeEach(() => { db = testDb(); });
const B = "https://app.example";
const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]);

async function setup() {
  const { token } = await requestLoginLink(db, "admin@example.com", B);
  const { userId } = (await verifyLoginLink(db, token))!;
  const c = (await createCompany(db, userId, { name: "Fiktiv Bygg AB", orgNumber: "559900-0001", country: "SE", adminName: "Ida" })) as { id: string };
  const admin: Scope = { userId, companyId: c.id, role: "admin" };
  const j = (await createJob(db, admin, { title: "Site manager", location: "Uppsala", employmentType: "full_time", workMode: "on_site", description: "" })) as { id: string };
  const cand = (await addCandidateToJob(db, admin, j.id, { name: "Johanna Lund", email: "j.lund@example.com" })) as { candidateId: string };
  db.raw.prepare("INSERT INTO staff (user_id, role, created_at) VALUES (?, 'super_admin', ?)").run(userId, new Date().toISOString());
  return { admin, jobId: j.id, candidateId: cand.candidateId, staff: { userId, role: "super_admin" as const } };
}

describe("PulsAnalys profiles", () => {
  it("is ordered only after PulsAnalys sets a price and the company turns it on", async () => {
    const { admin, candidateId, staff } = await setup();
    expect(await pa.placeOrder(db, admin, { product: "person", candidateId, confirm: true })).toMatchObject({ error: expect.stringContaining("off") });
    await pa.setCompanyOn(db, admin, true);
    expect(await pa.placeOrder(db, admin, { product: "person", candidateId, confirm: true })).toMatchObject({ error: expect.stringContaining("price") });
    expect(await pa.savePrices(db, staff, { contact: "not an email", currency: "SEK", person: "1 200", recruitment: "" })).toMatchObject({ errors: { contact: expect.any(String) } });
    expect(await pa.savePrices(db, staff, { contact: "partner@example.com", currency: "sek", person: "1 200,50", recruitment: "" })).toEqual({ ok: true });
    expect((await pa.prices(db)).person).toMatchObject({ amount_minor: 120050, currency: "SEK" });
    expect(await pa.placeOrder(db, admin, { product: "person", candidateId })).toMatchObject({ error: expect.stringContaining("confirm") });
    const r = (await pa.placeOrder(db, admin, { product: "person", candidateId, confirm: true, note: "Before Friday" })) as { id: string };
    expect(r.id).toBeTruthy();
    expect(await pa.placeOrder(db, admin, { product: "person", candidateId, confirm: true })).toMatchObject({ error: expect.stringContaining("already") });
    // Not offered: no price for recruitment profiles.
    expect(await pa.placeOrder(db, admin, { product: "recruitment", jobId: "x", confirm: true })).toMatchObject({ error: expect.any(String) });
    const mail = db.raw.prepare("SELECT to_address, body_text FROM email_outbox WHERE to_address = 'partner@example.com'").get() as { body_text: string };
    expect(mail.body_text).toContain("Johanna Lund <j.lund@example.com>");
    expect(mail.body_text).toContain("SEK 1,200.50");
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action IN ('pulsanalys_ordered','pulsanalys_prices_changed','pulsanalys_option_changed')").get()).toEqual({ n: 3 });
  });

  it("keeps the result PDF, logs every opening, and lets Three Eyes invoice", async () => {
    const { admin, candidateId, staff } = await setup();
    const files = testFiles();
    await pa.setCompanyOn(db, admin, true);
    await pa.savePrices(db, staff, { contact: "partner@example.com", currency: "SEK", person: "1000", recruitment: "3000" });
    const { id } = (await pa.placeOrder(db, admin, { product: "person", candidateId, confirm: true })) as { id: string };
    expect(await pa.deliver(db, files, { scope: admin }, id, { name: "x.docx", bytes: new Uint8Array([1, 2, 3, 4]) })).toMatchObject({ error: expect.stringContaining("PDF") });
    expect(await pa.deliver(db, files, { staff }, id, { name: "Johanna Lund profile.pdf", bytes: PDF })).toEqual({ ok: true });
    const [o] = await pa.ordersFor(db, admin, { candidateId });
    expect(o).toMatchObject({ status: "delivered", result_filename: "Johanna Lund profile.pdf" });
    expect(await pa.openResult(db, files, { scope: { ...admin, companyId: "other" } }, id)).toBeNull();
    expect(await pa.openResult(db, files, { scope: admin }, id)).toMatchObject({ filename: "Johanna Lund profile.pdf" });
    await pa.markBilled(db, staff, id);
    expect((await pa.allOrders(db, staff))[0].billed_at).toBeTruthy();
    // Deleting the candidate removes the result and the name; the order stays for billing.
    await deleteCandidate(db, files, admin.companyId, candidateId, "test", admin.userId);
    const after = db.raw.prepare("SELECT candidate_id, subject, result_key, amount_minor FROM pulsanalys_orders WHERE id = ?").get(id);
    expect(after).toEqual({ candidate_id: null, subject: "Deleted candidate", result_key: null, amount_minor: 100000 });
  });

  it("orders a recruitment profile on a job and can be cancelled", async () => {
    const { admin, jobId, staff } = await setup();
    await pa.setCompanyOn(db, admin, true);
    await pa.savePrices(db, staff, { contact: "partner@example.com", currency: "EUR", person: "", recruitment: "250" });
    const { id } = (await pa.placeOrder(db, admin, { product: "recruitment", jobId, confirm: true })) as { id: string };
    const hm: Scope = { ...admin, role: "hiring_manager" };
    await expect(pa.cancel(db, hm, id)).rejects.toThrow();
    expect(await pa.cancel(db, admin, id)).toEqual({ ok: true });
    expect((await pa.ordersFor(db, admin, { jobId }))[0].status).toBe("cancelled");
    expect(db.raw.prepare("SELECT COUNT(*) AS n FROM email_outbox WHERE subject LIKE 'Order cancelled%'").get()).toEqual({ n: 1 });
  });
});

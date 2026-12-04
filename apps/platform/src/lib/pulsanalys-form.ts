import { db, files } from "./env";
import { str } from "./scope-from";
import type { Scope } from "./scope";
import * as pa from "./repo/pulsanalys";

/** Handles the PulsAnalys forms on a candidate or job page. Null when the form is not one of ours. */
export async function handlePulsForm(f: FormData, s: Scope, target: { candidateId?: string; jobId?: string }): Promise<{ ok?: boolean; error?: string } | null> {
  const intent = str(f.get("intent"));
  if (intent === "pa-order") {
    const r = await pa.placeOrder(db(), s, { product: str(f.get("product")), ...target, note: str(f.get("note")), confirm: f.get("confirm") === "on" });
    return "error" in r ? { error: r.error } : { ok: true };
  }
  if (intent === "pa-cancel") return pa.cancel(db(), s, str(f.get("order")));
  if (intent === "pa-deliver") {
    const file = f.get("pdf");
    if (!(file instanceof File)) return { error: "Choose the PDF to add." };
    return pa.deliver(db(), files(), { scope: s }, str(f.get("order")), { name: file.name, bytes: new Uint8Array(await file.arrayBuffer()) });
  }
  return null;
}

export async function pulsPanelData(s: Scope, target: { candidateId?: string; jobId?: string }) {
  const [on, offer, orders] = await Promise.all([pa.companyOn(db(), s.companyId), pa.offer(db()), pa.ordersFor(db(), s, target)]);
  return { on, offer, orders };
}

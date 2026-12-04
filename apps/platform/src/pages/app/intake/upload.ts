import type { APIRoute } from "astro";
import { db, files, appKey } from "../../../lib/env";
import { scopeOf } from "../../../lib/scope-from";
import { Forbidden } from "../../../lib/scope";
import { addToIntake } from "../../../lib/repo/intake";
import { aiConfig } from "../../../lib/repo/settings";
import { loggedReader } from "../../../lib/repo/ai-work";

/** One CV per request: the browser sends the file and the text it extracted. */
export const POST: APIRoute = async ({ request, locals }) => {
  const s = scopeOf(locals.session);
  if (!s) return new Response(null, { status: 401 });
  const f = await request.formData();
  const file = f.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file." }, { status: 400 });
  const channel = f.get("channel") === "bank" ? "bank" : "bulk";
  try {
    const r = await addToIntake(db(), files(), s, {
      batchId: String(f.get("batch") ?? ""), jobId: String(f.get("job") ?? "") || null, channel,
      name: file.name, bytes: new Uint8Array(await file.arrayBuffer()), text: String(f.get("text") ?? ""),
    }, { cfg: await aiConfig(db(), s.companyId, appKey()), read: loggedReader(db(), s.companyId, s.userId) });
    return Response.json(r, { status: "error" in r ? 400 : 200 });
  } catch (e) {
    return Response.json({ error: e instanceof Forbidden ? e.message : "Something went wrong." }, { status: e instanceof Forbidden ? 403 : 500 });
  }
};

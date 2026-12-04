import type { APIRoute } from "astro";
import { db, files, appKey } from "../../../../lib/env";
import { scopeOf } from "../../../../lib/scope-from";
import { attachFromEmail } from "../../../../lib/repo/intake";
import { aiConfig } from "../../../../lib/repo/settings";
import { loggedReader } from "../../../../lib/repo/ai-work";

/** The CV the browser found in an emailed application (or none). */
export const POST: APIRoute = async ({ params, request, locals }) => {
  const s = scopeOf(locals.session);
  if (!s) return new Response(null, { status: 401 });
  const f = await request.formData();
  const file = f.get("file");
  try {
    const r = await attachFromEmail(db(), files(), s, params.id!, {
      name: file instanceof File ? file.name : "", bytes: file instanceof File ? new Uint8Array(await file.arrayBuffer()) : null,
      text: String(f.get("text") ?? ""), senderName: String(f.get("senderName") ?? ""),
    }, { cfg: await aiConfig(db(), s.companyId, appKey()), read: loggedReader(db(), s.companyId, s.userId) });
    return Response.json(r, { status: "error" in r ? 400 : 200 });
  } catch {
    return Response.json({ error: "Something went wrong." }, { status: 500 });
  }
};

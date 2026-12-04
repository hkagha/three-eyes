import type { APIRoute } from "astro";
import { db, files } from "../../../../lib/env";
import { scopeOf } from "../../../../lib/scope-from";
import { openRawEmail } from "../../../../lib/repo/intake";

/** The stored email, for the browser to unpack on the review screen. */
export const GET: APIRoute = async ({ params, locals }) => {
  const s = scopeOf(locals.session);
  if (!s) return new Response(null, { status: 401 });
  try {
    const obj = await openRawEmail(db(), files(), s, params.id!);
    if (!obj) return new Response("Not found", { status: 404 });
    return new Response(obj.body, { headers: { "content-type": "application/octet-stream", "cache-control": "no-store" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
};

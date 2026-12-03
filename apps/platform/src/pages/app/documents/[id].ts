import type { APIRoute } from "astro";
import { db, files } from "../../../lib/env";
import { scopeOf } from "../../../lib/scope-from";
import { openCvDocument } from "../../../lib/repo/documents";

/** Streams a stored CV to someone in the owning company. Shown inline, framed only by our own pages. */
export const GET: APIRoute = async ({ params, locals, url }) => {
  const s = scopeOf(locals.session);
  if (!s) return new Response("Not found", { status: 404 });
  const d = await openCvDocument(db(), files(), s, params.id!);
  if (!d) return new Response("Not found", { status: 404 });
  const disposition = url.searchParams.has("download") ? "attachment" : "inline";
  return new Response(d.body, {
    headers: {
      "Content-Type": d.mime,
      "Content-Length": String(d.size),
      "Content-Disposition": `${disposition}; filename*=UTF-8''${encodeURIComponent(d.filename)}`,
      "Content-Security-Policy": "frame-ancestors 'self'",
      "X-Frame-Options": "SAMEORIGIN",
      "Cache-Control": "private, no-store",
    },
  });
};

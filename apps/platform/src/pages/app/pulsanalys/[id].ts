import type { APIRoute } from "astro";
import { db, files } from "../../../lib/env";
import { scopeOf, staffOf } from "../../../lib/scope-from";
import { openResult } from "../../../lib/repo/pulsanalys";

/** Streams a PulsAnalys result PDF to the ordering company's team, or to a Three Eyes super admin. */
export const GET: APIRoute = async ({ params, locals, url }) => {
  const s = scopeOf(locals.session), st = staffOf(locals.session);
  const d = s ? await openResult(db(), files(), { scope: s }, params.id!) : st ? await openResult(db(), files(), { staff: st }, params.id!) : null;
  if (!d) return new Response("Not found", { status: 404 });
  return new Response(d.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(d.size),
      "Content-Disposition": `${url.searchParams.has("download") ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(d.filename)}`,
      "Content-Security-Policy": "frame-ancestors 'self'",
      "X-Frame-Options": "SAMEORIGIN",
      "Cache-Control": "private, no-store",
    },
  });
};

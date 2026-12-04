import type { APIRoute } from "astro";
import { db, files } from "../../../lib/env";
import { logoOf } from "../../../lib/repo/careers";

export const GET: APIRoute = async ({ params }) => {
  const o = await logoOf(db(), files(), params.slug!);
  if (!o) return new Response("Not found", { status: 404 });
  return new Response(o.body, { headers: { "Content-Type": o.httpMetadata?.contentType ?? "image/png", "Cache-Control": "public, max-age=3600", "Content-Security-Policy": "default-src 'none'" } });
};

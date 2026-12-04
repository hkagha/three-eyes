import type { APIRoute } from "astro";
import { db } from "../../lib/env";
import { portal, exportData } from "../../lib/repo/portal";

export const GET: APIRoute = async ({ url }) => {
  const p = await portal(db(), url.searchParams.get("t") ?? "");
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(JSON.stringify(await exportData(db(), p), null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": `attachment; filename="my-data-${p.company.replace(/[^\w]+/g, "-").toLowerCase()}.json"`, "Cache-Control": "private, no-store" },
  });
};

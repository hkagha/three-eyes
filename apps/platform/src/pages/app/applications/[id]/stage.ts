import type { APIRoute } from "astro";
import { db } from "../../../../lib/env";
import { moveStage, type Stage } from "../../../../lib/repo/candidates";
import { scopeOf } from "../../../../lib/scope-from";
import { Forbidden } from "../../../../lib/scope";

export const POST: APIRoute = async ({ params, request, locals, redirect }) => {
  const s = scopeOf(locals.session);
  if (!s) return new Response(null, { status: 401 });
  const f = await request.formData();
  const stage = String(f.get("stage") ?? "") as Stage;
  const start = String(f.get("startDate") ?? "") || undefined;
  const back = String(f.get("back") ?? "/app/jobs/");
  let result: { ok?: boolean; error?: string };
  try { result = await moveStage(db(), s, params.id!, stage, start); }
  catch (e) { result = { error: e instanceof Forbidden ? e.message : "Something went wrong." }; }
  if (request.headers.get("accept")?.includes("application/json")) {
    return Response.json(result, { status: result.ok ? 200 : 400 });
  }
  const safe = back.startsWith("/app/") ? back : "/app/jobs/";
  return redirect(result.ok ? safe : `${safe}?error=${encodeURIComponent(result.error ?? "")}`, 303);
};

import type { APIRoute } from "astro";
import { db, files } from "../../../../lib/env";
import { staffOf } from "../../../../lib/scope-from";
import { auditStmt } from "../../../../lib/repo/audit";

/** The jobseeker's CV, for Three Eyes staff only. Every opening is logged. */
export const GET: APIRoute = async ({ params, locals }) => {
  const st = staffOf(locals.session);
  if (!st) return new Response("Not found", { status: 404 });
  const o = await db().prepare("SELECT cv_storage_key, cv_filename, cv_mime_type FROM seal_orders WHERE id = ?").bind(params.id).first<{ cv_storage_key: string; cv_filename: string; cv_mime_type: string }>();
  const obj = o && (await files().get(o.cv_storage_key));
  if (!o || !obj) return new Response("Not found", { status: 404 });
  await auditStmt(db(), { actor: st.userId, action: "seal_cv_opened", entity: "seal_order", entityId: params.id }).run();
  return new Response(obj.body, {
    headers: {
      "Content-Type": o.cv_mime_type,
      "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(o.cv_filename)}`,
      "Content-Security-Policy": "frame-ancestors 'self'",
      "X-Frame-Options": "SAMEORIGIN",
      "Cache-Control": "private, no-store",
    },
  });
};

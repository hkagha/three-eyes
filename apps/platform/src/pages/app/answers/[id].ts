import type { APIRoute } from "astro";
import { db, files } from "../../../lib/env";
import { scopeOf } from "../../../lib/scope-from";
import { openClarificationFile } from "../../../lib/repo/portal";
import { evidenceResponse } from "../../../lib/repo/evidence";

/** Downloads a document a candidate sent with an answer, for the company's team. Every opening is logged. */
export const GET: APIRoute = async ({ params, locals }) => {
  const s = scopeOf(locals.session);
  const f = s ? await openClarificationFile(db(), files(), s, params.id!) : null;
  if (!f) return new Response("Not found", { status: 404 });
  return evidenceResponse(files(), f.storage_key, f.filename, f.mime_type);
};

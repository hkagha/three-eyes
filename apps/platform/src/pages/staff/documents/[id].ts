import type { APIRoute } from "astro";
import { db, files } from "../../../lib/env";
import { staffOf } from "../../../lib/scope-from";
import { openSealFile } from "../../../lib/repo/seal-questions";
import { evidenceResponse } from "../../../lib/repo/evidence";

/** Downloads a document a jobseeker sent for their CV seal, for Three Eyes staff. Every opening is logged. */
export const GET: APIRoute = async ({ params, locals }) => {
  const st = staffOf(locals.session);
  const f = st ? await openSealFile(db(), st, params.id!) : null;
  if (!f) return new Response("Not found", { status: 404 });
  return evidenceResponse(files(), f.storage_key, f.filename, f.mime_type);
};

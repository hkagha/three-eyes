/* Local development only: hands a .eml file to the same code the Worker's email handler calls,
   since `astro dev` has no email routing. Returns 404 outside `astro dev`. */
import type { APIRoute } from "astro";
import { db, files } from "../../lib/env";
import { receiveEmail } from "../../lib/repo/intake";
export const POST: APIRoute = async ({ request }) => {
  if (!import.meta.env.DEV) return new Response("Not found", { status: 404 });
  const f = await request.formData();
  const raw = f.get("raw") as File;
  const r = await receiveEmail(db(), files(), { to: String(f.get("to")), from: String(f.get("from")), subject: String(f.get("subject") ?? ""), raw: new Uint8Array(await raw.arrayBuffer()) });
  return Response.json(r);
};

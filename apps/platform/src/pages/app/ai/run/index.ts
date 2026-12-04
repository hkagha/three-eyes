import type { APIRoute } from "astro";
import { db, appKey } from "../../../../lib/env";
import { scopeOf } from "../../../../lib/scope-from";
import { canManageJobs } from "../../../../lib/scope";
import { canAccessCandidate } from "../../../../lib/repo/access";
import { processNext } from "../../../../lib/repo/ai-work";

/**
 * Does the next piece of AI work for this company, optionally for one candidate, while someone
 * waits on the page. The scheduled run does the rest in the background.
 */
export const POST: APIRoute = async ({ url, locals }) => {
  const s = scopeOf(locals.session);
  if (!s || !canManageJobs(s)) return Response.json({ status: "forbidden" }, { status: 403 });
  const candidateId = url.searchParams.get("candidate") ?? undefined;
  if (candidateId && !(await canAccessCandidate(db(), s, candidateId))) return Response.json({ status: "forbidden" }, { status: 403 });
  const r = await processNext(db(), appKey(), undefined, { companyId: s.companyId, candidateId });
  if (r) return Response.json({ status: r.status === "taken" ? "running" : r.status });
  const running = await db().prepare("SELECT 1 FROM ai_jobs WHERE company_id = ? AND status = 'running'" + (candidateId ? " AND candidate_id = ?" : "")).bind(s.companyId, ...(candidateId ? [candidateId] : [])).first();
  return Response.json({ status: running ? "running" : "idle" });
};

import type { APIRoute } from "astro";
import { db } from "../../../lib/env";
import { companyBySlug, openJobs } from "../../../lib/repo/careers";
import { labels } from "../../../lib/job-form";

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Open jobs as RSS, for job boards and aggregators that read feeds. */
export const GET: APIRoute = async ({ params, url }) => {
  const c = await companyBySlug(db(), params.slug!);
  if (!c) return new Response("Not found", { status: 404 });
  const jobs = await openJobs(db(), c.id);
  const base = `${url.origin}/careers/${c.slug}/`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${x(`Jobs at ${c.name}`)}</title><link>${base}</link><description>${x(`Open roles at ${c.name}`)}</description>
${jobs.map((j) => `<item><title>${x(j.title)}</title><link>${base}${j.id}/</link><guid>${base}${j.id}/</guid>${j.published_at ? `<pubDate>${new Date(j.published_at).toUTCString()}</pubDate>` : ""}<description>${x([j.location, labels.employment[j.employment_type], labels.mode[j.work_mode]].filter(Boolean).join(" · ") + "\n\n" + j.description.slice(0, 2000))}</description></item>`).join("\n")}
</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=600" } });
};

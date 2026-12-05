import type { APIRoute } from "astro";
import { locales } from "../i18n/locales";
import { getCopy } from "../content/copy";

/** Every page in every language that has its own copy, for search engines. */
const pages = [
  "/", "/cv-seal/", "/cv-seal/professionals/", "/cv-seal/international/", "/cv-seal/graduates/",
  "/platform/", "/platform/agencies/", "/platform/demo/", "/recruitment/", "/pulsanalys/", "/pricing/",
  "/trust/", "/verify/", "/jobs/", "/about/", "/resources/",
];

export const GET: APIRoute = ({ site }) => {
  const urls = locales
    .filter((l) => !getCopy(l.code).isFallback)
    .flatMap((l) => pages.map((p) => new URL(`/${l.code}${p}`, site).href));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};

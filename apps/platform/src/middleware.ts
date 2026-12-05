import { defineMiddleware } from "astro:middleware";
import { db } from "./lib/env";
import { readSession } from "./lib/repo/auth";

export const SESSION_COOKIE = "te_session";

export const onRequest = defineMiddleware(async (ctx, next) => {
  const sid = ctx.cookies.get(SESSION_COOKIE)?.value ?? null;
  ctx.locals.sessionId = sid;
  ctx.locals.session = sid ? await readSession(db(), sid) : null;
  const path = ctx.url.pathname;
  if ((path.startsWith("/app/") || path === "/signup/" || path.startsWith("/seal/order/") || path.startsWith("/seal/my/")) && !ctx.locals.session) {
    return ctx.redirect(`/login/?next=${encodeURIComponent(path)}`);
  }
  if (path.startsWith("/app/") && !ctx.locals.session?.companyId) return ctx.redirect(ctx.locals.session?.staffRole ? "/staff/" : "/signup/");
  if (path.startsWith("/staff/")) {
    if (!ctx.locals.session) return ctx.redirect(`/login/?next=${encodeURIComponent(path)}`);
    if (!ctx.locals.session.staffRole) return new Response("Not found", { status: 404 });
  }
  let res = await next();
  // Routes answer a bare "Not found" when something is missing or not theirs to see. People
  // opening a page get the proper page instead; downloads and API calls keep the plain answer.
  if (res.status === 404 && ctx.request.method === "GET" && !path.startsWith("/404") && (ctx.request.headers.get("accept") ?? "").includes("text/html") && !(res.headers.get("content-type") ?? "").includes("text/html")) {
    res = await ctx.rewrite("/404/");
  }
  if (!res.headers.has("X-Frame-Options")) res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "same-origin");
  if (!import.meta.env.DEV) res.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (/^\/(app|staff|login|report|candidate|approve|seal)\//.test(path)) res.headers.set("Cache-Control", "no-store");
  return res;
});

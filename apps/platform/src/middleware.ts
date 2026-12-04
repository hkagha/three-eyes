import { defineMiddleware } from "astro:middleware";
import { db } from "./lib/env";
import { readSession } from "./lib/repo/auth";

export const SESSION_COOKIE = "te_session";

export const onRequest = defineMiddleware(async (ctx, next) => {
  const sid = ctx.cookies.get(SESSION_COOKIE)?.value ?? null;
  ctx.locals.sessionId = sid;
  ctx.locals.session = sid ? await readSession(db(), sid) : null;
  const path = ctx.url.pathname;
  if ((path.startsWith("/app/") || path === "/signup/") && !ctx.locals.session) {
    return ctx.redirect(`/login/?next=${encodeURIComponent(path)}`);
  }
  if (path.startsWith("/app/") && !ctx.locals.session?.companyId) return ctx.redirect(ctx.locals.session?.staffRole ? "/staff/" : "/signup/");
  if (path.startsWith("/staff/")) {
    if (!ctx.locals.session) return ctx.redirect(`/login/?next=${encodeURIComponent(path)}`);
    if (!ctx.locals.session.staffRole) return new Response("Not found", { status: 404 });
  }
  const res = await next();
  if (!res.headers.has("X-Frame-Options")) res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "same-origin");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (/^\/(app|staff|login|report|candidate|approve|seal)\//.test(path)) res.headers.set("Cache-Control", "no-store");
  return res;
});

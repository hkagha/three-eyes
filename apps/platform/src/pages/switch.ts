import type { APIRoute } from "astro";
import { db } from "../lib/env";
import { switchCompany } from "../lib/repo/workspaces";

/** Moves the signed-in person to another of their workspaces. */
export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const s = locals.session;
  if (!s || !locals.sessionId) return redirect("/login/", 303);
  const to = String((await request.formData()).get("to") ?? "");
  if (to === "desk") return redirect(s.staffRole ? "/staff/" : "/choose/", 303);
  try {
    await switchCompany(db(), locals.sessionId, s.userId, to);
  } catch {
    return redirect("/choose/", 303);
  }
  return redirect("/app/", 303);
};

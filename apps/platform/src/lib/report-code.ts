/** The report code an employer typed is kept in a short-lived cookie, never in the URL or history. */
import type { AstroCookies } from "astro";
export const CODE_COOKIE = "te_code";
export const setCode = (c: AstroCookies, code: string) =>
  c.set(CODE_COOKIE, code, { httpOnly: true, secure: !import.meta.env.DEV, sameSite: "lax", path: "/report/", maxAge: 3600 });
export const getCode = (c: AstroCookies) => c.get(CODE_COOKIE)?.value ?? "";
export const COUNTRY_NAMES: Record<string, string> = { SE: "Sweden", FI: "Finland", NO: "Norway", DK: "Denmark", EE: "Estonia", LV: "Latvia", LT: "Lithuania", PL: "Poland" };

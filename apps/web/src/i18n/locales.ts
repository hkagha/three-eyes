export const locales = [
  { code: "en", htmlLang: "en", label: "English", market: "International" },
  { code: "sv", htmlLang: "sv", label: "Svenska", market: "Sverige, Åland" },
  { code: "fi", htmlLang: "fi", label: "Suomi", market: "Suomi" },
  { code: "no", htmlLang: "nb", label: "Norsk", market: "Norge" },
  { code: "da", htmlLang: "da", label: "Dansk", market: "Danmark" },
  { code: "et", htmlLang: "et", label: "Eesti", market: "Eesti" },
  { code: "lv", htmlLang: "lv", label: "Latviešu", market: "Latvija" },
  { code: "lt", htmlLang: "lt", label: "Lietuvių", market: "Lietuva" },
  { code: "pl", htmlLang: "pl", label: "Polski", market: "Polska" },
] as const;

export type LocaleCode = (typeof locales)[number]["code"];
export const defaultLocale: LocaleCode = "en";

export function getLocale(code: string) {
  const l = locales.find((x) => x.code === code);
  if (!l) throw new Error(`Unknown locale ${code}`);
  return l;
}

export function localePaths() {
  return locales.map((l) => ({ params: { lang: l.code } }));
}

/** The hiring platform, where sign-in, company sign-up and report checks live. */
export const APP_URL = "https://app.threeeyes.work";

/** Build a path inside a locale: href("sv", "/cv-seal/") -> "/sv/cv-seal/" */
export function href(lang: LocaleCode, path = "/") {
  if (path.startsWith("/login/?next=company-signup")) return `${APP_URL}/signup/`;
  // "Verify my CV": the order page signs the jobseeker in first if needed.
  if (path.startsWith("/login/?next=seal")) return `${APP_URL}/seal/order/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}

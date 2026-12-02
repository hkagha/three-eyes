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

/** Build a path inside a locale: href("sv", "/cv-seal/") -> "/sv/cv-seal/" */
export function href(lang: LocaleCode, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}

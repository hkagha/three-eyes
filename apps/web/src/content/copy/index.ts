import type { LocaleCode } from "../../i18n/locales";
import { en, type Copy } from "./en";

/**
 * Each language is written from scratch by a native copywriter (decision Q37).
 * Until a language file exists, pages render the English copy, marked with
 * lang="en" and a visible notice, so nothing is machine translated.
 */
const written: Partial<Record<LocaleCode, Copy>> = { en };

export function getCopy(lang: LocaleCode): { t: Copy; contentLang: LocaleCode; isFallback: boolean } {
  const t = written[lang];
  if (t) return { t, contentLang: lang, isFallback: false };
  return { t: en, contentLang: "en", isFallback: true };
}

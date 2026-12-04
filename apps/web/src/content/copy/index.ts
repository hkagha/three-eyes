import type { LocaleCode } from "../../i18n/locales";
import { en, type Copy } from "./en";
import { sv } from "./sv";
import { fi } from "./fi";
import { no } from "./no";
import { da } from "./da";
import { et } from "./et";
import { lv } from "./lv";
import { lt } from "./lt";
import { pl } from "./pl";

/**
 * Q37 revised (4 Dec 2026): every language is written now from the English and
 * goes live straight away; a native copywriter reviews each one before launch.
 * A language without a file still renders the English copy, marked with
 * lang="en" and a visible notice.
 */
const written: Partial<Record<LocaleCode, Copy>> = { en, sv, fi, no, da, et, lv, lt, pl };

export function getCopy(lang: LocaleCode): { t: Copy; contentLang: LocaleCode; isFallback: boolean } {
  const t = written[lang];
  if (t) return { t, contentLang: lang, isFallback: false };
  return { t: en, contentLang: "en", isFallback: true };
}

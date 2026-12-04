/**
 * What the platform reads from a CV. Text extraction happens in the browser (pdf.js, or the
 * .docx XML), so the server only receives plain text. Without an AI key we read contact details
 * with patterns and keep the full text for search; with the company's own key we also ask the
 * model for the work history, so each line can be checked later.
 */
export type LineKind = "experience" | "education" | "language" | "certificate" | "other";
export interface ParsedLine { kind: LineKind; title: string; organisation: string; period: string }
export interface ParsedCv {
  name: string;
  email: string;
  phone: string;
  headline: string;
  location: string;
  links: string[];
  lines: ParsedLine[];
  /** "patterns" when read without AI, otherwise the provider that read it. */
  readBy: string;
}
export const MAX_TEXT = 60_000;

export const emptyParsed = (): ParsedCv => ({ name: "", email: "", phone: "", headline: "", location: "", links: [], lines: [], readBy: "patterns" });

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const PHONE = /(?:\+|00)\d[\d\s().-]{6,18}\d|\b0\d[\d\s-]{6,14}\d\b/;
const LINK = /\b(?:https?:\/\/)?(?:[a-z]{2,3}\.)?(?:linkedin\.com\/in\/[\w%-]+|github\.com\/[\w-]+)\/?/gi;
const HEADING = /^(curriculum vitae|cv|resume|résumé|meritförteckning|lebenslauf|ansioluettelo|levnedsbeskrivelse|personal details|contact|kontakt|profil|profile)$/i;

/** Normalises extracted text: no control characters, single spaces, trimmed lines, capped length. */
export function cleanText(text: string) {
  return text
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .split(/\r?\n/)
    .map((l) => l.replace(/[ \t\u00A0]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_TEXT);
}

function looksLikeName(line: string) {
  if (line.length < 4 || line.length > 60 || HEADING.test(line)) return false;
  if (/[@\d:/|•]/.test(line)) return false;
  const words = line.split(" ").filter(Boolean);
  if (words.length < 2 || words.length > 5) return false;
  return words.every((w) => /^[\p{Lu}][\p{L}'’.-]*$/u.test(w) || /^(van|von|de|der|af|da|di|la|le|el|al|bin)$/i.test(w));
}
const titleCase = (s: string) => s.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

/** Contact details by pattern. Wrong guesses are corrected on the review screen before saving. */
export function readWithPatterns(text: string, filename = ""): ParsedCv {
  const p = emptyParsed();
  p.email = (text.match(EMAIL)?.[0] ?? "").toLowerCase();
  p.phone = (text.match(PHONE)?.[0] ?? "").replace(/\s+/g, " ").trim();
  p.links = [...new Set((text.match(LINK) ?? []).map((l) => l.replace(/^https?:\/\//i, "").replace(/\/$/, "").toLowerCase()))].slice(0, 5);
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 15);
  const nameLine = lines.find(looksLikeName) ?? lines.find((l) => looksLikeName(titleCase(l)));
  if (nameLine) {
    p.name = looksLikeName(nameLine) && nameLine !== nameLine.toUpperCase() ? nameLine : titleCase(nameLine);
    const after = lines[lines.indexOf(nameLine) + 1];
    if (after && after.length <= 80 && !EMAIL.test(after) && !PHONE.test(after) && !/^\d/.test(after)) p.headline = after;
  } else if (p.email) {
    // jane.doe@ → Jane Doe, only when the local part clearly holds two names.
    const local = p.email.split("@")[0];
    if (/^[a-z]+[._-][a-z]+$/.test(local)) p.name = titleCase(local.replace(/[._-]/, " "));
  }
  if (!p.name && filename) {
    const base = filename.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").replace(/\b(cv|resume|résumé|curriculum vitae|\d{4})\b/gi, "").trim();
    if (looksLikeName(titleCase(base))) p.name = titleCase(base);
  }
  return p;
}

/** Merges an AI reading over the pattern reading. The patterns win for email, which they read exactly. */
export function mergeParsed(base: ParsedCv, ai: Partial<ParsedCv> | null, provider: string): ParsedCv {
  if (!ai) return base;
  const s = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const kinds: LineKind[] = ["experience", "education", "language", "certificate", "other"];
  return {
    name: s(ai.name, 120) || base.name,
    email: base.email || s(ai.email, 200).toLowerCase(),
    phone: base.phone || s(ai.phone, 40),
    headline: s(ai.headline, 120) || base.headline,
    location: s(ai.location, 120) || base.location,
    links: [...new Set([...base.links, ...(Array.isArray(ai.links) ? ai.links.map((l) => s(l, 200)).filter(Boolean) : [])])].slice(0, 8),
    lines: (Array.isArray(ai.lines) ? ai.lines : []).slice(0, 40).map((l) => ({
      kind: kinds.includes(l?.kind as LineKind) ? (l.kind as LineKind) : "other",
      title: s(l?.title, 200),
      organisation: s(l?.organisation, 200),
      period: s(l?.period, 60),
    })).filter((l) => l.title),
    readBy: provider,
  };
}

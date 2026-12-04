/**
 * Each company may bring its own AI key. There is no platform default: without a key the CV is
 * read with patterns only and nothing is analysed or searched. The key goes from our server to
 * the provider the company chose, so that provider is the company's processor.
 */
import { z } from "zod";
import { type ParsedCv } from "../cv-parse";
import { chatJson, research, jsonFromText, type Source } from "./call";
import { CV_INSTRUCTIONS, CV_JSON_SCHEMA, cvUserMessage, ANALYSIS_INSTRUCTIONS, ANALYSIS_SCHEMA, researchInstructions, numberedLines, type ResearchScope } from "./prompt";
import type { AiConfig } from "./providers";

export * from "./providers";
export type { Source } from "./call";

/** Test seam: tests replace the provider call. */
export type AiReader = (cfg: AiConfig, text: string) => Promise<Partial<ParsedCv>>;

const Line = z.object({ kind: z.enum(["experience", "education", "language", "certificate", "other"]).catch("other"), title: z.string(), organisation: z.string().catch(""), period: z.string().catch("") });
const Cv = z.object({
  name: z.string().catch(""), email: z.string().catch(""), phone: z.string().catch(""), headline: z.string().catch(""),
  location: z.string().catch(""), links: z.array(z.string()).catch([]), lines: z.array(Line).catch([]),
});

export const readCvWithAi: AiReader = async (cfg, text) =>
  Cv.parse(await chatJson(cfg, { system: CV_INSTRUCTIONS, user: cvUserMessage(text), name: "cv", schema: CV_JSON_SCHEMA as unknown as Record<string, unknown> }));

export const Analysis = z.object({
  summary: z.string().catch(""),
  years_experience: z.number().nullable().catch(null),
  seniority: z.string().catch("unknown"),
  highest_education: z.string().catch(""),
  average_tenure_months: z.number().nullable().catch(null),
  gaps: z.array(z.object({ start: z.string(), end: z.string(), months: z.number() })).catch([]),
  industries: z.array(z.string()).catch([]),
  suggested_titles: z.array(z.string()).catch([]),
  flags: z.array(z.object({ line: z.number().int().catch(0), reason: z.string(), severity: z.enum(["low", "medium", "high"]).catch("low"), question: z.string().catch("") })).catch([]),
});
export type AnalysisResult = z.infer<typeof Analysis>;
export interface CvInput { text: string; name: string; lines: { title: string; organisation: string; period: string; kind: string }[]; /** The candidate's answers to the company's questions, and documents they sent. */ answers?: string }
export type AiAnalyser = (cfg: AiConfig, cv: CvInput) => Promise<AnalysisResult>;

const answersBlock = (a?: string) => (a ? `\n<candidate_answers>\n${a}\n</candidate_answers>` : "");

export const analyseCv: AiAnalyser = async (cfg, cv) =>
  Analysis.parse(await chatJson(cfg, {
    system: ANALYSIS_INSTRUCTIONS,
    user: `<lines>\n${numberedLines(cv.lines) || "(no lines were read)"}\n</lines>\n<cv>\n${cv.text.slice(0, 60_000)}\n</cv>${answersBlock(cv.answers)}`,
    name: "analysis", schema: ANALYSIS_SCHEMA as unknown as Record<string, unknown>,
  }));

const SourceZ = z.object({ url: z.string(), title: z.string().catch("") });
export const Research = z.object({
  profile_summary: z.string().catch(""),
  searched: z.array(z.string()).catch([]),
  findings: z.array(z.object({
    line: z.number().int(),
    verdict: z.enum(["supported", "partly", "contradicted", "not_found"]).catch("not_found"),
    explanation: z.string().catch(""),
    sources: z.array(SourceZ).catch([]),
  })).catch([]),
  profile: z.array(z.object({
    topic: z.enum(["identity", "career", "companies", "publications", "media", "social", "reputation", "other"]).catch("other"),
    finding: z.string(),
    concern: z.boolean().catch(false),
    sources: z.array(SourceZ).catch([]),
  })).catch([]),
});
export type { ResearchScope } from "./prompt";
export type ResearchFindings = z.infer<typeof Research> & { allSources: Source[] };
export interface ResearchInput extends CvInput { email: string; location: string; headline: string; links: string }
export type AiResearcher = (cfg: AiConfig, cv: ResearchInput, scope: ResearchScope) => Promise<ResearchFindings>;

export const researchCv: AiResearcher = async (cfg, cv, scope) => {
  const user = [
    `Applicant: ${cv.name}`,
    cv.headline && `Current role (from the CV): ${cv.headline}`,
    cv.location && `Location (from the CV): ${cv.location}`,
    cv.links && `Links in the CV: ${cv.links}`,
    `\nStatements to check:\n${numberedLines(cv.lines)}`,
    `\n<cv>\n${cv.text.slice(0, 30_000)}\n</cv>`,
    answersBlock(cv.answers),
  ].filter(Boolean).join("\n");
  const r = await research(cfg, researchInstructions(scope), user);
  const parsed = Research.parse(jsonFromText(r.text));
  // Keep only sources the provider actually returned, when it returned any.
  const known = new Set(r.sources.map((s) => s.url));
  const seen = (s: { url: string }) => known.has(s.url) || [...known].some((k) => k.startsWith(s.url) || s.url.startsWith(k));
  if (known.size) {
    for (const f of parsed.findings) f.sources = f.sources.filter(seen);
    for (const p of parsed.profile) p.sources = p.sources.filter(seen);
  }
  return { ...parsed, allSources: r.sources };
};

export const SAMPLE_CV = `Ida Marklund
Project engineer
ida.marklund@example.com · +46 70 000 00 00 · Västerås, Sweden

Experience
Project engineer, Fiktiv Bygg AB, 2021–present
Site assistant, Exempel Entreprenad AB, 2018–2021

Education
MSc Civil Engineering, Example Institute of Technology, 2013–2018

Languages
Swedish (native), English (fluent)`;

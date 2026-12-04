/**
 * Each company may bring its own AI key. There is no platform default: without a key the CV is
 * read with patterns only. The key goes from our server to the provider the company chose,
 * so that provider is their processor, under their own agreement with it.
 */
import { type ParsedCv } from "../cv-parse";
import { readWithAnthropic, ANTHROPIC_DEFAULT_MODEL } from "./anthropic";
import { readWithOpenAI, OPENAI_DEFAULT_MODEL } from "./openai";
import { readWithMistral, MISTRAL_DEFAULT_MODEL } from "./mistral";

export const AI_PROVIDERS = {
  mistral: { label: "Mistral AI (France)", defaultModel: MISTRAL_DEFAULT_MODEL, read: readWithMistral },
  anthropic: { label: "Anthropic (Claude)", defaultModel: ANTHROPIC_DEFAULT_MODEL, read: readWithAnthropic },
  openai: { label: "OpenAI", defaultModel: OPENAI_DEFAULT_MODEL, read: readWithOpenAI },
} as const;
export type AiProvider = keyof typeof AI_PROVIDERS;
export const isProvider = (p: unknown): p is AiProvider => typeof p === "string" && p in AI_PROVIDERS;

export interface AiConfig { provider: AiProvider; model: string; apiKey: string }
/** Test seam: tests replace the provider call. */
export type AiReader = (cfg: AiConfig, text: string) => Promise<Partial<ParsedCv>>;
export const readCvWithAi: AiReader = (cfg, text) => AI_PROVIDERS[cfg.provider].read(cfg.apiKey, cfg.model, text);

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

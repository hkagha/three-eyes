/**
 * The AI providers a company can connect, where each one runs, and which tasks each region can
 * do. A company brings its own key; Three Eyes has no default AI. Regions outside the EU/EEA need
 * an admin's acknowledgement before CV data is sent there.
 */
export type AiTask = "read" | "analyse" | "research";
export interface Region { label: string; base: string; inEu: boolean; research: boolean; note?: string }
export interface ProviderInfo {
  label: string;
  regions: Record<string, Region>;
  models: Record<AiTask, string>;
  /** "Custom" endpoints are entered by the admin. */
  custom?: boolean;
}

export type AiProvider = "mistral" | "openai" | "anthropic" | "compatible";
export const AI_PROVIDERS: Record<AiProvider, ProviderInfo> = {
  mistral: {
    label: "Mistral AI",
    regions: {
      eu: { label: "EU endpoint (api.eu.mistral.ai)", base: "https://api.eu.mistral.ai", inEu: true, research: false, note: "Mistral's EU endpoint has no web search, so online due diligence needs the standard endpoint." },
      global: { label: "Standard endpoint (api.mistral.ai)", base: "https://api.mistral.ai", inEu: false, research: true, note: "Mistral may process requests outside the EU on its standard endpoint." },
    },
    models: { read: "mistral-large-latest", analyse: "mistral-large-latest", research: "mistral-medium-latest" },
  },
  openai: {
    label: "OpenAI",
    regions: {
      eu: { label: "EU data residency (eu.api.openai.com)", base: "https://eu.api.openai.com", inEu: true, research: true, note: "Needs an OpenAI project created in the EU region." },
      global: { label: "Standard (api.openai.com, United States)", base: "https://api.openai.com", inEu: false, research: true },
    },
    models: { read: "gpt-5-mini", analyse: "gpt-5", research: "gpt-5" },
  },
  anthropic: {
    label: "Anthropic (Claude)",
    regions: {
      global: { label: "Claude API (United States and global)", base: "https://api.anthropic.com", inEu: false, research: true, note: "Anthropic's own API does not offer EU-only processing." },
    },
    models: { read: "claude-sonnet-5-5", analyse: "claude-opus-5-5", research: "claude-opus-5-5" },
  },
  compatible: {
    label: "Other OpenAI-compatible endpoint",
    custom: true,
    regions: {
      eu: { label: "Runs in the EU/EEA", base: "", inEu: true, research: false, note: "Reading and analysis only. Online due diligence needs a provider with web search." },
      outside: { label: "Runs outside the EU/EEA", base: "", inEu: false, research: false, note: "Reading and analysis only. Online due diligence needs a provider with web search." },
    },
    models: { read: "", analyse: "", research: "" },
  },
};
export const isProvider = (p: unknown): p is AiProvider => typeof p === "string" && p in AI_PROVIDERS;
export const regionOf = (p: AiProvider, r: string): Region | null => (AI_PROVIDERS[p].regions as Record<string, Region>)[r] ?? null;
export const defaultRegion = (p: AiProvider) => Object.keys(AI_PROVIDERS[p].regions)[0];

/** A custom endpoint must be a public https URL, never an internal address. */
export function checkBaseUrl(raw: string): string | null {
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
  const h = u.hostname.toLowerCase();
  if (!h.includes(".") || h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || /^[\d.]+$/.test(h) || h.includes(":")) return null;
  return `${u.origin}${u.pathname.replace(/\/+$/, "")}`;
}

export interface AiConfig {
  provider: AiProvider;
  region: string;
  /** API root without a trailing slash, for example https://api.mistral.ai */
  base: string;
  apiKey: string;
  /** The model for the task this config was made for. */
  model: string;
  task: AiTask;
}

/**
 * The two kinds of call made to a company's AI: a JSON answer to a fixed schema (reading and
 * analysis), and research with the provider's own web search (due diligence). Network only: no
 * database here, so tests can replace these calls.
 */
import Anthropic from "@anthropic-ai/sdk";
import type { AiConfig } from "./providers";

export interface JsonRequest { system: string; user: string; name: string; schema: Record<string, unknown>; maxTokens?: number }
export interface Source { url: string; title: string }
export interface ResearchResult { text: string; sources: Source[] }

async function failed(r: Response, who: string): Promise<never> {
  throw new Error(`${who} answered ${r.status}: ${(await r.text()).slice(0, 240)}`);
}

export async function chatJson(cfg: AiConfig, q: JsonRequest): Promise<unknown> {
  if (cfg.provider === "anthropic") {
    const client = new Anthropic({ apiKey: cfg.apiKey, baseURL: cfg.base, maxRetries: 1, timeout: 120_000 });
    const response = await client.messages.create({
      model: cfg.model,
      max_tokens: q.maxTokens ?? 8000,
      system: q.system,
      messages: [{ role: "user", content: q.user }],
      output_config: { format: { type: "json_schema", schema: q.schema }, effort: "low" },
    } as Anthropic.MessageCreateParamsNonStreaming);
    if (response.stop_reason === "refusal") throw new Error("The model declined this request.");
    if (response.stop_reason === "max_tokens") throw new Error("The model's answer was cut off. Try a larger model.");
    const text = response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    return JSON.parse(text);
  }
  // Mistral, OpenAI and OpenAI-compatible endpoints share the Chat Completions shape.
  const r = await fetch(`${cfg.base}/v1/chat/completions`, {
    method: "POST",
    headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: cfg.model,
      messages: [{ role: "system", content: q.system }, { role: "user", content: q.user }],
      response_format: { type: "json_schema", json_schema: { name: q.name, strict: true, schema: q.schema } },
    }),
  });
  if (!r.ok) await failed(r, "The AI provider");
  const j = (await r.json()) as { choices?: { message?: { content?: string; refusal?: string } }[] };
  const m = j.choices?.[0]?.message;
  if (m?.refusal) throw new Error("The model declined this request.");
  return JSON.parse(m?.content ?? "{}");
}

const uniq = (s: Source[]) => [...new Map(s.filter((x) => /^https?:\/\//.test(x.url)).map((x) => [x.url, x])).values()];

export async function research(cfg: AiConfig, system: string, user: string): Promise<ResearchResult> {
  if (cfg.provider === "anthropic") {
    const client = new Anthropic({ apiKey: cfg.apiKey, baseURL: cfg.base, maxRetries: 1, timeout: 600_000 });
    const messages: Anthropic.MessageParam[] = [{ role: "user", content: user }];
    const text: string[] = [], sources: Source[] = [];
    for (let turn = 0; turn < 5; turn++) {
      const response = await client.messages.create({
        model: cfg.model,
        max_tokens: 16000,
        system,
        tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 20 }],
        messages,
      } as Anthropic.MessageCreateParamsNonStreaming);
      for (const b of response.content as unknown as Record<string, unknown>[]) {
        if (b.type === "text") {
          text.push(String(b.text));
          for (const c of (b.citations as { url?: string; title?: string }[] | undefined) ?? []) if (c.url) sources.push({ url: c.url, title: c.title ?? c.url });
        }
        if (b.type === "web_search_tool_result" && Array.isArray(b.content)) {
          for (const c of b.content as { url?: string; title?: string }[]) if (c.url) sources.push({ url: c.url, title: c.title ?? c.url });
        }
      }
      if (response.stop_reason === "pause_turn") { messages.push({ role: "assistant", content: response.content }); text.length = 0; continue; }
      if (response.stop_reason === "refusal") throw new Error("The model declined this request.");
      break;
    }
    return { text: text.join(""), sources: uniq(sources) };
  }
  if (cfg.provider === "openai") {
    const r = await fetch(`${cfg.base}/v1/responses`, {
      method: "POST",
      headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ model: cfg.model, instructions: system, input: user, tools: [{ type: "web_search" }] }),
    });
    if (!r.ok) await failed(r, "OpenAI");
    const j = (await r.json()) as { output?: { type: string; content?: { type: string; text?: string; annotations?: { type: string; url?: string; title?: string }[] }[] }[] };
    const text: string[] = [], sources: Source[] = [];
    for (const o of j.output ?? []) if (o.type === "message") for (const c of o.content ?? []) {
      if (c.text) text.push(c.text);
      for (const a of c.annotations ?? []) if (a.type === "url_citation" && a.url) sources.push({ url: a.url, title: a.title ?? a.url });
    }
    return { text: text.join(""), sources: uniq(sources) };
  }
  if (cfg.provider === "mistral") {
    const r = await fetch(`${cfg.base}/v1/conversations`, {
      method: "POST",
      headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ model: cfg.model, instructions: system, inputs: [{ role: "user", content: user }], tools: [{ type: "web_search" }] }),
    });
    if (!r.ok) await failed(r, "Mistral");
    const j = (await r.json()) as { outputs?: { type: string; content?: unknown }[] };
    const text: string[] = [], sources: Source[] = [];
    for (const o of j.outputs ?? []) {
      if (o.type !== "message.output") continue;
      if (typeof o.content === "string") { text.push(o.content); continue; }
      for (const c of (o.content as { type: string; text?: string; url?: string; title?: string }[]) ?? []) {
        if (c.type === "text" && c.text) text.push(c.text);
        if (c.type === "tool_reference" && c.url) sources.push({ url: c.url, title: c.title ?? c.url });
      }
    }
    return { text: text.join(""), sources: uniq(sources) };
  }
  throw new Error("This AI provider has no web search. Choose Mistral, OpenAI or Anthropic for online due diligence.");
}

/** The first JSON object in a model's text answer (it may be wrapped in a code fence). */
export function jsonFromText(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = fenced ? fenced[1] : text;
  const a = body.indexOf("{"), b = body.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("The model's answer had no result in it.");
  return JSON.parse(body.slice(a, b + 1));
}

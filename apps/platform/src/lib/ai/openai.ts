/** Reads a CV with the company's own OpenAI key, through the Chat Completions JSON schema mode. */
import type { ParsedCv } from "../cv-parse";
import { CV_INSTRUCTIONS, CV_JSON_SCHEMA, cvUserMessage } from "./prompt";

export const OPENAI_DEFAULT_MODEL = "gpt-5-mini";

export async function readWithOpenAI(apiKey: string, model: string, text: string): Promise<Partial<ParsedCv>> {
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: model || OPENAI_DEFAULT_MODEL,
      messages: [{ role: "system", content: CV_INSTRUCTIONS }, { role: "user", content: cvUserMessage(text) }],
      response_format: { type: "json_schema", json_schema: { name: "cv", strict: true, schema: CV_JSON_SCHEMA } },
    }),
  });
  if (!r.ok) throw new Error(`OpenAI answered ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = (await r.json()) as { choices?: { message?: { content?: string; refusal?: string } }[] };
  const m = j.choices?.[0]?.message;
  if (m?.refusal) throw new Error("The model declined to read this CV.");
  return JSON.parse(m?.content ?? "{}");
}

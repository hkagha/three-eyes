/** Reads a CV with the company's own Mistral key (Mistral AI, France), JSON schema mode. */
import type { ParsedCv } from "../cv-parse";
import { CV_INSTRUCTIONS, CV_JSON_SCHEMA, cvUserMessage } from "./prompt";

export const MISTRAL_DEFAULT_MODEL = "mistral-large-latest";

export async function readWithMistral(apiKey: string, model: string, text: string): Promise<Partial<ParsedCv>> {
  const r = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: model || MISTRAL_DEFAULT_MODEL,
      messages: [{ role: "system", content: CV_INSTRUCTIONS }, { role: "user", content: cvUserMessage(text) }],
      response_format: { type: "json_schema", json_schema: { name: "cv", strict: true, schema: CV_JSON_SCHEMA } },
    }),
  });
  if (!r.ok) throw new Error(`Mistral answered ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = (await r.json()) as { choices?: { message?: { content?: string } }[] };
  return JSON.parse(j.choices?.[0]?.message?.content ?? "{}");
}

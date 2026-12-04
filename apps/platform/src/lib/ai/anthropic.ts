/** Reads a CV with the company's own Anthropic key (Claude), using structured outputs. */
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import type { ParsedCv } from "../cv-parse";
import { CV_INSTRUCTIONS, cvUserMessage } from "./prompt";

const Cv = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  headline: z.string(),
  location: z.string(),
  links: z.array(z.string()),
  lines: z.array(z.object({ kind: z.enum(["experience", "education", "language", "certificate", "other"]), title: z.string(), organisation: z.string(), period: z.string() })),
});

export const ANTHROPIC_DEFAULT_MODEL = "claude-opus-5-5";

export async function readWithAnthropic(apiKey: string, model: string, text: string): Promise<Partial<ParsedCv>> {
  const client = new Anthropic({ apiKey, maxRetries: 1, timeout: 60_000 });
  const response = await client.messages.parse({
    model: model || ANTHROPIC_DEFAULT_MODEL,
    max_tokens: 8000,
    system: CV_INSTRUCTIONS,
    messages: [{ role: "user", content: cvUserMessage(text) }],
    output_config: { format: zodOutputFormat(Cv), effort: "low" },
  });
  if (response.stop_reason === "refusal") throw new Error("The model declined to read this CV.");
  if (!response.parsed_output) throw new Error("The model's answer could not be read.");
  return response.parsed_output;
}

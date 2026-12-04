/**
 * Ready-made questions for the HR manager to pick from: the AI analysis's flags, and the online
 * check's findings that were only partly supported, contradicted or not found. A person always
 * decides whether to ask, and can change the words.
 */
import type { candidateAi } from "./repo/ai-work";

export interface Suggestion { question: string; reason: string; lineId: string | null; wantsDocument: boolean; origin: "analysis" | "online" }
type Ai = Awaited<ReturnType<typeof candidateAi>>;

export function suggestQuestions(ai: Ai, lines: { id: string }[]): Suggestion[] {
  if (!ai) return [];
  const out: Suggestion[] = [];
  for (const f of ai.report?.findings ?? []) {
    if (f.review === "dismissed" || f.verdict === "supported") continue;
    const st = f.statement.length > 160 ? `${f.statement.slice(0, 157)}…` : f.statement;
    const question = f.verdict === "contradicted"
      ? `Your CV says "${st}". What we found in public sources differs from this. Could you tell us more, and send a document that shows it if you have one?`
      : f.verdict === "partly"
        ? `Could you tell us more about "${st}"? A document that shows it, such as a certificate or a reference letter, would help if you have one.`
        : `We could not find "${st}" in public sources. Could you send a document that shows it, such as a certificate, a diploma or a reference letter?`;
    out.push({ question, reason: `Online check: ${f.verdict === "contradicted" ? "contradicted" : f.verdict === "partly" ? "partly supported" : "nothing found"}. ${f.explanation}`, lineId: f.line_id, wantsDocument: true, origin: "online" });
  }
  for (const fl of ai.analysis?.flags ?? []) {
    if (!fl.question) continue;
    out.push({ question: fl.question, reason: `CV analysis: ${fl.reason}`, lineId: fl.line_id ?? lines[fl.line - 1]?.id ?? null, wantsDocument: false, origin: "analysis" });
  }
  return out;
}

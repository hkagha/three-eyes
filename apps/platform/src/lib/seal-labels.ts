import type { OrderStatus } from "./repo/seal";
export const statusLabel: Record<OrderStatus, string> = {
  awaiting_payment: "Awaiting payment",
  ai_check: "Online check",
  waiting_jobseeker: "Waiting for jobseeker",
  human_checks: "Human checks",
  draft_review: "Draft with jobseeker",
  issued: "Issued",
  revoked: "Revoked",
};
export const STEPS: OrderStatus[] = ["ai_check", "waiting_jobseeker", "human_checks", "draft_review", "issued"];
export const methodLabel: Record<string, string> = { registry: "Official register", document: "Document from the issuer", call: "Phone call", email: "Email" };
export const outcomeLabel: Record<string, string> = { confirmed: "Confirmed", contradicted: "Contradicted", no_answer: "No answer", declined: "Declined to answer" };
export const kindLabel: Record<string, string> = { experience: "Experience", education: "Education", language: "Languages", certificate: "Certificates", other: "Other" };
export const KINDS = ["experience", "education", "language", "certificate", "other"] as const;

/** Working days left until the due date, negative when overdue. */
export function workingDaysLeft(due: string | null) {
  if (!due) return null;
  const today = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
  const end = new Date(due + "T00:00:00Z");
  const sign = end >= today ? 1 : -1;
  let n = 0;
  const d = new Date(sign > 0 ? today : end);
  const stop = sign > 0 ? end : today;
  while (d < stop) { d.setUTCDate(d.getUTCDate() + 1); const w = d.getUTCDay(); if (w !== 0 && w !== 6) n++; }
  return sign * n;
}
export function dueText(due: string | null) {
  const n = workingDaysLeft(due);
  if (n === null) return "Clock paused";
  if (n < 0) return `${-n} working ${n === -1 ? "day" : "days"} overdue`;
  if (n === 0) return "Due today";
  return `${n} working ${n === 1 ? "day" : "days"} left`;
}

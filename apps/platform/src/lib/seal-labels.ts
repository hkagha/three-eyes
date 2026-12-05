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

/** Where an order stands, in the jobseeker's words. */
export function jobseekerStatus(o: { status: OrderStatus; open_questions?: number; draft_accepted_at?: string | null; expires_at?: string | null }) {
  switch (o.status) {
    case "awaiting_payment": return "Waiting for payment";
    case "ai_check": case "human_checks": return "We're checking your CV";
    case "waiting_jobseeker": return o.open_questions ? "We have questions for you" : "We're checking your CV";
    case "draft_review": return o.draft_accepted_at ? "Draft accepted, report on its way" : "Your draft is ready to review";
    case "issued": return o.expires_at && o.expires_at < new Date().toISOString() ? "Expired" : "Report issued";
    case "revoked": return "Report revoked";
  }
}

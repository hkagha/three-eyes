import { type Db, newId, now } from "../db";
import { auditStmt } from "./audit";

export const TRIAL_DAYS = 90;
export const COUNTRIES = ["SE", "FI", "NO", "DK", "EE", "LV", "LT", "PL"] as const;
export type Country = (typeof COUNTRIES)[number];

export interface NewCompany { name: string; orgNumber: string; country: string; adminName: string }

export function validateCompany(c: NewCompany) {
  const errors: Record<string, string> = {};
  if (c.name.trim().length < 2) errors.name = "Enter the company name.";
  if (!/^[A-Za-z0-9-]{5,20}$/.test(c.orgNumber.trim())) errors.orgNumber = "Enter the organisation number as it appears in the company register.";
  if (!COUNTRIES.includes(c.country as Country)) errors.country = "Choose a country.";
  if (c.adminName.trim().length < 2) errors.adminName = "Enter your name.";
  return errors;
}

/** Self-signup: creates the company on a 3-month trial with the signed-in user as admin. */
export async function createCompany(db: Db, userId: string, c: NewCompany) {
  const errors = validateCompany(c);
  if (Object.keys(errors).length) return { errors };
  const exists = await db.prepare("SELECT id FROM companies WHERE country = ? AND org_number = ?").bind(c.country, c.orgNumber.trim()).first();
  if (exists) return { errors: { orgNumber: "A company with this organisation number already has an account. Ask its admin to invite you." } };
  const id = newId("cmp");
  const t = now();
  const trialEnds = new Date(Date.now() + TRIAL_DAYS * 86_400_000).toISOString();
  await db.batch([
    db.prepare("INSERT INTO companies (id, name, org_number, country, status, trial_ends_at, created_at) VALUES (?, ?, ?, ?, 'trial', ?, ?)").bind(id, c.name.trim(), c.orgNumber.trim(), c.country, trialEnds, t),
    db.prepare("INSERT INTO memberships (user_id, company_id, role, created_at) VALUES (?, ?, 'admin', ?)").bind(userId, id, t),
    db.prepare("UPDATE users SET name = COALESCE(name, ?) WHERE id = ?").bind(c.adminName.trim(), userId),
    auditStmt(db, { actor: userId, companyId: id, action: "company_created", entity: "company", entityId: id, detail: { trialEnds } }),
  ]);
  return { id };
}

export function trialDaysLeft(trialEndsAt: string | null, at = new Date()) {
  if (!trialEndsAt) return null;
  return Math.max(0, Math.ceil((new Date(trialEndsAt).getTime() - at.getTime()) / 86_400_000));
}

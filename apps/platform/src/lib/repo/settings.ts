/** Company settings for CV intake: which channels are on, how long CVs are kept, and AI reading. */
import { type Db, now } from "../db";
import { type Scope, ensure, canManagePeople } from "../scope";
import { encryptSecret, decryptSecret } from "../crypto";
import { auditStmt } from "./audit";
import { AI_PROVIDERS, isProvider, type AiConfig, type AiProvider } from "../ai";

export interface CompanySettings {
  intake_bulk: boolean;
  intake_bank: boolean;
  intake_email: boolean;
  retention_months: number;
  ai_reading: boolean;
  ai_provider: AiProvider | null;
  ai_model: string;
  has_ai_key: boolean;
  recruiters_see_bank: boolean;
}
export const DEFAULT_SETTINGS: CompanySettings = {
  intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6,
  ai_reading: true, ai_provider: null, ai_model: "", has_ai_key: false, recruiters_see_bank: true,
};
export const RETENTION_CHOICES = [3, 6, 12, 18, 24, 36];

interface Row { intake_bulk: number; intake_bank: number; intake_email: number; retention_months: number; ai_reading: number; ai_provider: string | null; ai_model: string; ai_key_enc: string | null; recruiters_see_bank: number }
const read = (db: Db, companyId: string) =>
  db.prepare("SELECT intake_bulk, intake_bank, intake_email, retention_months, ai_reading, ai_provider, ai_model, ai_key_enc, recruiters_see_bank FROM company_settings WHERE company_id = ?").bind(companyId).first<Row>();

export async function getSettings(db: Db, companyId: string): Promise<CompanySettings> {
  const r = await read(db, companyId);
  if (!r) return { ...DEFAULT_SETTINGS };
  return {
    intake_bulk: !!r.intake_bulk, intake_bank: !!r.intake_bank, intake_email: !!r.intake_email,
    retention_months: r.retention_months, ai_reading: !!r.ai_reading,
    ai_provider: isProvider(r.ai_provider) ? r.ai_provider : null, ai_model: r.ai_model ?? "",
    has_ai_key: !!r.ai_key_enc, recruiters_see_bank: !!r.recruiters_see_bank,
  };
}

export interface SettingsInput {
  intake_bulk: boolean; intake_bank: boolean; intake_email: boolean; retention_months: number;
  ai_reading: boolean; ai_provider: string; ai_model: string; recruiters_see_bank: boolean;
  /** A new key replaces the stored one. Empty keeps it. */
  ai_key?: string;
  remove_ai_key?: boolean;
}

export async function saveSettings(db: Db, s: Scope, input: SettingsInput, appKey: string | undefined) {
  ensure(canManagePeople(s));
  const errors: Record<string, string> = {};
  if (!RETENTION_CHOICES.includes(input.retention_months)) errors.retention_months = "Choose how long to keep CVs.";
  const provider = input.ai_provider === "" ? null : input.ai_provider;
  if (provider !== null && !isProvider(provider)) errors.ai_provider = "Choose an AI provider.";
  const key = (input.ai_key ?? "").trim();
  if (key && !provider) errors.ai_provider = "Choose which provider this key is for.";
  if (key && (key.length < 20 || key.length > 300 || /\s/.test(key))) errors.ai_key = "This doesn't look like an API key. Paste it again.";
  if (key && !appKey) errors.ai_key = "Keys can't be stored yet. The platform's encryption key is missing.";
  const model = input.ai_model.trim();
  if (model && !/^[\w.:/-]{2,80}$/.test(model)) errors.ai_model = "Enter the model name exactly as the provider writes it.";
  if (Object.keys(errors).length) return { errors };

  const current = await read(db, s.companyId);
  let enc = current?.ai_key_enc ?? null;
  if (input.remove_ai_key) enc = null;
  if (key) enc = await encryptSecret(key, appKey!);
  // A key belongs to one provider. Switching provider without a new key drops the old key.
  if (!key && current?.ai_provider && provider !== current.ai_provider) enc = null;

  const t = now();
  const b = (v: boolean) => (v ? 1 : 0);
  await db.batch([
    db.prepare(
      `INSERT INTO company_settings (company_id, intake_bulk, intake_bank, intake_email, retention_months, ai_reading, ai_provider, ai_model, ai_key_enc, recruiters_see_bank, updated_by, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (company_id) DO UPDATE SET intake_bulk = excluded.intake_bulk, intake_bank = excluded.intake_bank, intake_email = excluded.intake_email,
         retention_months = excluded.retention_months, ai_reading = excluded.ai_reading, ai_provider = excluded.ai_provider, ai_model = excluded.ai_model,
         ai_key_enc = excluded.ai_key_enc, recruiters_see_bank = excluded.recruiters_see_bank, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    ).bind(s.companyId, b(input.intake_bulk), b(input.intake_bank), b(input.intake_email), input.retention_months, b(input.ai_reading), provider, model, enc, b(input.recruiters_see_bank), s.userId, t),
    auditStmt(db, {
      actor: s.userId, companyId: s.companyId, action: "settings_changed", entity: "company", entityId: s.companyId,
      // Never the key itself.
      detail: { intake_bulk: input.intake_bulk, intake_bank: input.intake_bank, intake_email: input.intake_email, retention_months: input.retention_months, ai_reading: input.ai_reading, ai_provider: provider, key_changed: !!key || !!input.remove_ai_key },
    }),
  ]);
  return { ok: true };
}

/** The company's AI setup, decrypted, or null when AI reading is off or no key is stored. */
export async function aiConfig(db: Db, companyId: string, appKey: string | undefined): Promise<AiConfig | null> {
  const r = await read(db, companyId);
  if (!r || !r.ai_reading || !r.ai_key_enc || !isProvider(r.ai_provider) || !appKey) return null;
  try {
    const apiKey = await decryptSecret(r.ai_key_enc, appKey);
    return { provider: r.ai_provider, model: r.ai_model || AI_PROVIDERS[r.ai_provider].defaultModel, apiKey };
  } catch {
    return null;
  }
}

/** Company settings for CV intake: which channels are on, how long CVs are kept, and AI reading. */
import { type Db, now } from "../db";
import { type Scope, ensure, canManagePeople } from "../scope";
import { encryptSecret, decryptSecret } from "../crypto";
import { auditStmt } from "./audit";
import { AI_PROVIDERS, isProvider, regionOf, defaultRegion, checkBaseUrl, type AiConfig, type AiProvider, type AiTask } from "../ai/providers";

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
  ai_region: string;
  ai_base_url: string;
  ai_model_analysis: string;
  ai_model_research: string;
  ai_analysis: boolean;
  ai_research: boolean;
  /** The provider and region an admin acknowledged as outside the EU/EEA, if any. */
  ai_region_ack: string | null;
  ai_region_ack_at: string | null;
  dd_scope: "cv" | "full";
  dd_criminal: boolean;
  dd_private: boolean;
  dd_skip_approval: boolean;
  dd_skip_notice: boolean;
}
export const DEFAULT_SETTINGS: CompanySettings = {
  intake_bulk: true, intake_bank: true, intake_email: false, retention_months: 6,
  ai_reading: true, ai_provider: null, ai_model: "", has_ai_key: false, recruiters_see_bank: true,
  ai_region: "", ai_base_url: "", ai_model_analysis: "", ai_model_research: "", ai_analysis: true, ai_research: false, ai_region_ack: null, ai_region_ack_at: null,
  dd_scope: "full", dd_criminal: false, dd_private: false, dd_skip_approval: false, dd_skip_notice: false,
};
export const RETENTION_CHOICES = [3, 6, 12, 18, 24, 36];

interface Row {
  intake_bulk: number; intake_bank: number; intake_email: number; retention_months: number; ai_reading: number; ai_provider: string | null; ai_model: string; ai_key_enc: string | null; recruiters_see_bank: number;
  ai_region: string; ai_base_url: string; ai_model_analysis: string; ai_model_research: string; ai_analysis: number; ai_research: number; ai_region_ack: string | null; ai_region_ack_at: string | null;
  dd_scope: string; dd_criminal: number; dd_private: number; dd_skip_approval: number; dd_skip_notice: number;
}
const read = (db: Db, companyId: string) =>
  db.prepare("SELECT intake_bulk, intake_bank, intake_email, retention_months, ai_reading, ai_provider, ai_model, ai_key_enc, recruiters_see_bank, ai_region, ai_base_url, ai_model_analysis, ai_model_research, ai_analysis, ai_research, ai_region_ack, ai_region_ack_at, dd_scope, dd_criminal, dd_private, dd_skip_approval, dd_skip_notice FROM company_settings WHERE company_id = ?").bind(companyId).first<Row>();

/** Whether CV data would leave the EU/EEA with this provider and region, so an admin must acknowledge it. */
export const needsAck = (provider: AiProvider | null, region: string) => !!provider && !(regionOf(provider, region)?.inEu ?? false);
const ackKey = (provider: AiProvider, region: string) => `${provider}:${region}`;

export async function getSettings(db: Db, companyId: string): Promise<CompanySettings> {
  const r = await read(db, companyId);
  if (!r) return { ...DEFAULT_SETTINGS };
  return {
    intake_bulk: !!r.intake_bulk, intake_bank: !!r.intake_bank, intake_email: !!r.intake_email,
    retention_months: r.retention_months, ai_reading: !!r.ai_reading,
    ai_provider: isProvider(r.ai_provider) ? r.ai_provider : null, ai_model: r.ai_model ?? "",
    has_ai_key: !!r.ai_key_enc, recruiters_see_bank: !!r.recruiters_see_bank,
    ai_region: r.ai_region ?? "", ai_base_url: r.ai_base_url ?? "", ai_model_analysis: r.ai_model_analysis ?? "", ai_model_research: r.ai_model_research ?? "",
    ai_analysis: !!r.ai_analysis, ai_research: !!r.ai_research, ai_region_ack: r.ai_region_ack, ai_region_ack_at: r.ai_region_ack_at,
    dd_scope: r.dd_scope === "cv" ? "cv" : "full", dd_criminal: !!r.dd_criminal, dd_private: !!r.dd_private, dd_skip_approval: !!r.dd_skip_approval, dd_skip_notice: !!r.dd_skip_notice,
  };
}

export interface SettingsInput {
  intake_bulk: boolean; intake_bank: boolean; intake_email: boolean; retention_months: number;
  ai_reading: boolean; ai_provider: string; ai_model: string; recruiters_see_bank: boolean;
  ai_region?: string; ai_base_url?: string; ai_model_analysis?: string; ai_model_research?: string; ai_analysis?: boolean; ai_research?: boolean;
  /** The admin ticked the box accepting that CV data leaves the EU/EEA. */
  ai_region_ack?: boolean;
  dd_scope?: string; dd_criminal?: boolean; dd_private?: boolean; dd_skip_approval?: boolean; dd_skip_notice?: boolean;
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
  const modelOk = (m: string) => !m || /^[\w.:/@-]{2,100}$/.test(m);
  const model = input.ai_model.trim(), modelA = (input.ai_model_analysis ?? "").trim(), modelR = (input.ai_model_research ?? "").trim();
  if (!modelOk(model)) errors.ai_model = "Enter the model name exactly as the provider writes it.";
  if (!modelOk(modelA)) errors.ai_model_analysis = "Enter the model name exactly as the provider writes it.";
  if (!modelOk(modelR)) errors.ai_model_research = "Enter the model name exactly as the provider writes it.";
  const p = provider !== null && isProvider(provider) ? provider : null;
  let region = (input.ai_region ?? "").trim();
  if (p && !regionOf(p, region)) region = defaultRegion(p);
  let baseUrl = "";
  if (p && AI_PROVIDERS[p].custom) {
    const b = checkBaseUrl((input.ai_base_url ?? "").trim());
    if (!b) errors.ai_base_url = "Enter the endpoint's https address, for example https://api.example.eu.";
    else baseUrl = b;
    if (!model) errors.ai_model = "Enter the model name for this endpoint.";
  }
  const research = !!input.ai_research;
  if (p && research && !regionOf(p, region)!.research) errors.ai_research = "This provider and region have no web search. Choose another to run online due diligence.";
  const current0 = await read(db, s.companyId);
  const ackHeld = !!p && current0?.ai_region_ack === ackKey(p, region);
  if (p && needsAck(p, region) && !ackHeld && !input.ai_region_ack) errors.ai_region_ack = "Confirm that you accept CV data being processed outside the EU/EEA, or choose an EU region.";
  // Keys are stored encrypted with the platform's own key. Without it set up, say so instead of failing.
  if (key && !appKey) errors.ai_key = "Saving AI keys isn't switched on yet on this platform. Contact Three Eyes.";
  if (Object.keys(errors).length) return { errors };

  const current = current0;
  let enc = current?.ai_key_enc ?? null;
  if (input.remove_ai_key) enc = null;
  if (key) enc = await encryptSecret(key, appKey!);
  // A key belongs to one provider. Switching provider without a new key drops the old key.
  if (!key && current?.ai_provider && provider !== current.ai_provider) enc = null;
  const newAck = p && needsAck(p, region) ? (ackHeld ? current0!.ai_region_ack : ackKey(p, region)) : null;
  const ackChanged = !!newAck && !ackHeld;
  const ddChanges = (["dd_criminal", "dd_private", "dd_skip_approval", "dd_skip_notice"] as const).filter((k) => !!current0?.[k] !== !!input[k]);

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
    db.prepare(
      `UPDATE company_settings SET ai_region = ?, ai_base_url = ?, ai_model_analysis = ?, ai_model_research = ?, ai_analysis = ?, ai_research = ?,
         ai_region_ack = ?, ai_region_ack_by = CASE WHEN ? THEN ? ELSE (CASE WHEN ? IS NULL THEN NULL ELSE ai_region_ack_by END) END,
         ai_region_ack_at = CASE WHEN ? THEN ? ELSE (CASE WHEN ? IS NULL THEN NULL ELSE ai_region_ack_at END) END
       WHERE company_id = ?`,
    ).bind(p ? region : "", baseUrl, modelA, modelR, b(input.ai_analysis ?? true), b(research), newAck, b(ackChanged), s.userId, newAck, b(ackChanged), t, newAck, s.companyId),
    db.prepare("UPDATE company_settings SET dd_scope = ?, dd_criminal = ?, dd_private = ?, dd_skip_approval = ?, dd_skip_notice = ? WHERE company_id = ?")
      .bind(input.dd_scope === "cv" ? "cv" : "full", b(!!input.dd_criminal), b(!!input.dd_private), b(!!input.dd_skip_approval), b(!!input.dd_skip_notice), s.companyId),
    ...ddChanges.map((k) => auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "due_diligence_limit_changed", entity: "company", entityId: s.companyId, detail: { setting: k, on: !!input[k as keyof SettingsInput] } })),
    ...(ackChanged ? [auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "ai_region_acknowledged", entity: "company", entityId: s.companyId, detail: { provider: p, region, region_label: regionOf(p!, region)!.label } })] : []),
    auditStmt(db, {
      actor: s.userId, companyId: s.companyId, action: "settings_changed", entity: "company", entityId: s.companyId,
      // Never the key itself.
      detail: { intake_bulk: input.intake_bulk, intake_bank: input.intake_bank, intake_email: input.intake_email, retention_months: input.retention_months, ai_reading: input.ai_reading, ai_provider: provider, ai_region: region, ai_analysis: input.ai_analysis ?? true, ai_research: research, key_changed: !!key || !!input.remove_ai_key },
    }),
  ]);
  return { ok: true };
}

/**
 * The company's AI setup for one task, decrypted, or null when that task is off, no key is stored,
 * or the provider runs outside the EU/EEA without an admin's acknowledgement.
 */
/** What the company has chosen for due diligence. */
export async function ddChoices(db: Db, companyId: string) {
  const v = await getSettings(db, companyId);
  return { full: v.dd_scope === "full", criminal: v.dd_criminal, privateLife: v.dd_private, skipApproval: v.dd_skip_approval, skipNotice: v.dd_skip_notice };
}

export async function aiConfig(db: Db, companyId: string, appKey: string | undefined, task: AiTask = "read"): Promise<AiConfig | null> {
  const r = await read(db, companyId);
  if (!r || !r.ai_key_enc || !isProvider(r.ai_provider) || !appKey) return null;
  if (task === "read" && !r.ai_reading) return null;
  if (task === "analyse" && !r.ai_analysis) return null;
  if (task === "research" && !r.ai_research) return null;
  const provider = r.ai_provider;
  const regionKey = regionOf(provider, r.ai_region) ? r.ai_region : defaultRegion(provider);
  const region = regionOf(provider, regionKey)!;
  if (!region.inEu && r.ai_region_ack !== ackKey(provider, regionKey)) return null;
  if (task === "research" && !region.research) return null;
  const base = AI_PROVIDERS[provider].custom ? r.ai_base_url : region.base;
  if (!base) return null;
  const chosen = task === "analyse" ? r.ai_model_analysis : task === "research" ? r.ai_model_research : "";
  const model = chosen || r.ai_model || AI_PROVIDERS[provider].models[task];
  if (!model) return null;
  try {
    const apiKey = await decryptSecret(r.ai_key_enc, appKey);
    return { provider, region: regionKey, base, apiKey, model: chosen || (task === "read" ? r.ai_model : "") || AI_PROVIDERS[provider].models[task] || r.ai_model, task };
  } catch {
    return null;
  }
}

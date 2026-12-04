/**
 * Deletes candidates when the company's retention period has passed. A candidate is kept while
 * they have an open application, or if they were hired. The clock runs from their last
 * activity (added, moved, noted, tagged, or a new CV). Runs once a day from the Worker's cron.
 */
import { forgetCandidateStmts } from "./pulsanalys";
import { noConsentDue } from "./portal";
import type { Db, Stmt } from "../db";
import type { Files } from "../files";
import { auditStmt } from "./audit";

const KEEP = `EXISTS (SELECT 1 FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id AND a.stage NOT IN ('rejected','withdrawn'))`;
const EXPIRED = `COALESCE(c.last_activity_at, c.created_at) < strftime('%Y-%m-%dT%H:%M:%fZ', ?, '-' || COALESCE((SELECT cs.retention_months FROM company_settings cs WHERE cs.company_id = c.company_id), 6) || ' months')`;

/** Candidates whose data is due for deletion by `at` (an ISO time). */
export async function dueForDeletion(db: Db, at: string, companyId?: string, limit = 100) {
  const r = await db
    .prepare(`SELECT c.id, c.company_id FROM candidates c WHERE ${EXPIRED} AND NOT ${KEEP}${companyId ? " AND c.company_id = ?" : ""} LIMIT ?`)
    .bind(at, ...(companyId ? [companyId] : []), limit)
    .all<{ id: string; company_id: string }>();
  return r.results;
}

/** How many of a company's candidates will be deleted within the next `days` days, for the settings page. */
export async function upcomingDeletions(db: Db, companyId: string, days = 30) {
  const at = new Date(Date.now() + days * 86400_000).toISOString();
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM candidates c WHERE c.company_id = ? AND ${EXPIRED} AND NOT ${KEEP}`).bind(companyId, at).first<{ n: number }>();
  return Number(r?.n ?? 0);
}

export async function deleteCandidate(db: Db, files: Files, companyId: string, candidateId: string, reason: string, actor: string | null = null) {
  const docs = await db.prepare("SELECT storage_key FROM cv_documents WHERE candidate_id = ? AND company_id = ?").bind(candidateId, companyId).all<{ storage_key: string }>();
  for (const d of docs.results) await files.delete(d.storage_key);
  const answerDocs = await db.prepare("SELECT storage_key FROM clarification_files WHERE candidate_id = ? AND company_id = ?").bind(candidateId, companyId).all<{ storage_key: string }>();
  for (const d of answerDocs.results) await files.delete(d.storage_key);
  const pa = await forgetCandidateStmts(db, files, companyId, candidateId);
  const del = (table: string): Stmt => db.prepare(`DELETE FROM ${table} WHERE candidate_id = ? AND company_id = ?`).bind(candidateId, companyId);
  await db.batch([
    db.prepare("DELETE FROM candidate_search WHERE candidate_id = ?").bind(candidateId),
    ...pa, del("dd_findings"), del("dd_reports"), del("candidate_analysis"), del("ai_jobs"), del("candidate_consents"),
    // The AI log keeps that an operation happened, not its content about the person.
    db.prepare("UPDATE ai_operations SET candidate_id = NULL, output = NULL WHERE candidate_id = ? AND company_id = ?").bind(candidateId, companyId),
    del("application_answers"), del("clarification_files"), del("question_rounds"), del("clarifications"), del("candidate_links"),
    db.prepare("UPDATE data_requests SET candidate_id = NULL, message = '' WHERE candidate_id = ? AND company_id = ?").bind(candidateId, companyId),
    del("candidate_tags"), del("candidate_notes"), del("cv_lines"), del("cv_documents"), del("applications"),
    db.prepare("UPDATE cv_intake SET candidate_id = NULL WHERE candidate_id = ? AND company_id = ?").bind(candidateId, companyId),
    db.prepare("DELETE FROM candidates WHERE id = ? AND company_id = ?").bind(candidateId, companyId),
    // The log keeps that a deletion happened, never who the person was.
    auditStmt(db, { actor, companyId, action: "candidate_deleted", entity: "candidate", entityId: candidateId, detail: { reason } }),
  ]);
}

/** The daily clean-up. Also clears intake items nobody reviewed within 30 days. */
export async function runRetention(db: Db, files: Files, at = new Date().toISOString()) {
  const due = await dueForDeletion(db, at, undefined, 200);
  for (const c of due) await deleteCandidate(db, files, c.company_id, c.id, "retention_period_passed");
  const noConsent = await noConsentDue(db, at);
  for (const c of noConsent) await deleteCandidate(db, files, c.company_id, c.id, "no_consent_to_keep");
  const stale = await db.prepare("SELECT id, storage_key, status FROM cv_intake WHERE (status = 'pending' OR status = 'failed') AND created_at < strftime('%Y-%m-%dT%H:%M:%fZ', ?, '-30 days') LIMIT 200").bind(at).all<{ id: string; storage_key: string }>();
  for (const i of stale.results) {
    await files.delete(i.storage_key);
    await db.prepare("UPDATE cv_intake SET status = 'discarded', text_content = '', parsed = '{}', error = 'Not reviewed within 30 days.' WHERE id = ?").bind(i.id).run();
  }
  // Discarded and confirmed intake rows keep no personal data beyond 30 days.
  await db.prepare("DELETE FROM cv_intake WHERE status IN ('discarded','confirmed') AND created_at < strftime('%Y-%m-%dT%H:%M:%fZ', ?, '-30 days')").bind(at).run();
  return { candidates: due.length, no_consent: noConsent.length, intake: stale.results.length };
}

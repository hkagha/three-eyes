/** Recruiter tools on the CV bank: tags, ratings, notes, saved searches and bulk actions. */
import { type Db, type Stmt, newId, now } from "../db";
import { type Scope, canManageJobs, ensure } from "../scope";
import { auditStmt } from "./audit";
import { canAccessCandidate, canAccessJob } from "./access";
import { reindexStmts } from "./search";

export const touchStmt = (db: Db, companyId: string, candidateId: string) =>
  db.prepare("UPDATE candidates SET last_activity_at = ? WHERE id = ? AND company_id = ?").bind(now(), candidateId, companyId);

export function normaliseTag(t: string) {
  return t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\p{L}\p{N}#+.-]/gu, "").slice(0, 40);
}
export const parseTags = (text: string) => [...new Set(text.split(/[,;\n]/).map(normaliseTag).filter((t) => t.length >= 2))].slice(0, 20);

async function guard(db: Db, s: Scope, candidateId: string) {
  ensure(canManageJobs(s));
  if (!(await canAccessCandidate(db, s, candidateId))) throw new Error("Candidate not found.");
}

export async function getTags(db: Db, s: Scope, candidateId: string) {
  const r = await db.prepare("SELECT tag FROM candidate_tags WHERE candidate_id = ? AND company_id = ? ORDER BY tag").bind(candidateId, s.companyId).all<{ tag: string }>();
  return r.results.map((x) => x.tag);
}
export function addTagStmts(db: Db, companyId: string, candidateId: string, tags: string[]) {
  const t = now();
  return tags.map((tag) => db.prepare("INSERT INTO candidate_tags (company_id, candidate_id, tag, created_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING").bind(companyId, candidateId, tag, t));
}
export async function addTags(db: Db, s: Scope, candidateId: string, text: string) {
  await guard(db, s, candidateId);
  const tags = parseTags(text);
  if (!tags.length) return { error: "Type a tag of at least two characters." };
  await db.batch([...addTagStmts(db, s.companyId, candidateId, tags), touchStmt(db, s.companyId, candidateId), ...reindexStmts(db, s.companyId, candidateId)]);
  return { ok: true };
}
export async function removeTag(db: Db, s: Scope, candidateId: string, tag: string) {
  await guard(db, s, candidateId);
  await db.batch([db.prepare("DELETE FROM candidate_tags WHERE candidate_id = ? AND company_id = ? AND tag = ?").bind(candidateId, s.companyId, tag), ...reindexStmts(db, s.companyId, candidateId)]);
  return { ok: true };
}
/** Every tag used in the company, most used first, for filters and suggestions. */
export async function companyTags(db: Db, s: Scope) {
  const r = await db.prepare("SELECT tag, COUNT(*) AS n FROM candidate_tags WHERE company_id = ? GROUP BY tag ORDER BY n DESC, tag LIMIT 200").bind(s.companyId).all<{ tag: string; n: number }>();
  return r.results;
}

export async function setRating(db: Db, s: Scope, candidateId: string, rating: number | null) {
  await guard(db, s, candidateId);
  if (rating !== null && !(Number.isInteger(rating) && rating >= 1 && rating <= 5)) return { error: "Rate from 1 to 5." };
  await db.batch([
    db.prepare("UPDATE candidates SET rating = ?, last_activity_at = ? WHERE id = ? AND company_id = ?").bind(rating, now(), candidateId, s.companyId),
  ]);
  return { ok: true };
}

export interface Note { id: string; body: string; created_at: string; author: string; author_id: string }
export async function listNotes(db: Db, s: Scope, candidateId: string) {
  if (!(await canAccessCandidate(db, s, candidateId))) return [];
  const r = await db
    .prepare("SELECT n.id, n.body, n.created_at, n.author_id, COALESCE(NULLIF(u.name, ''), u.email) AS author FROM candidate_notes n JOIN users u ON u.id = n.author_id WHERE n.candidate_id = ? AND n.company_id = ? ORDER BY n.created_at DESC")
    .bind(candidateId, s.companyId)
    .all<Note>();
  return r.results;
}
export async function addNote(db: Db, s: Scope, candidateId: string, body: string) {
  if (!(await canAccessCandidate(db, s, candidateId))) return { error: "Candidate not found." };
  const text = body.trim();
  if (text.length < 2) return { error: "Write a note first." };
  if (text.length > 4000) return { error: "Keep the note under 4,000 characters." };
  await db.batch([
    db.prepare("INSERT INTO candidate_notes (id, company_id, candidate_id, author_id, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(newId("note"), s.companyId, candidateId, s.userId, text, now()),
    touchStmt(db, s.companyId, candidateId),
  ]);
  return { ok: true };
}
export async function deleteNote(db: Db, s: Scope, noteId: string) {
  // Authors delete their own notes; admins any note.
  const r = await db.prepare("DELETE FROM candidate_notes WHERE id = ? AND company_id = ? AND (author_id = ? OR ? = 'admin')").bind(noteId, s.companyId, s.userId, s.role).run();
  return r.meta.changes === 1 ? { ok: true } : { error: "Note not found." };
}

export async function listSavedSearches(db: Db, s: Scope) {
  const r = await db.prepare("SELECT id, name, query FROM saved_searches WHERE company_id = ? AND user_id = ? ORDER BY name").bind(s.companyId, s.userId).all<{ id: string; name: string; query: string }>();
  return r.results;
}
export async function saveSearch(db: Db, s: Scope, name: string, query: string) {
  const n = name.trim().slice(0, 80);
  if (n.length < 2) return { error: "Name the search." };
  const q = new URLSearchParams(query);
  q.delete("page");
  const count = await db.prepare("SELECT COUNT(*) AS n FROM saved_searches WHERE company_id = ? AND user_id = ?").bind(s.companyId, s.userId).first<{ n: number }>();
  if (Number(count?.n ?? 0) >= 50) return { error: "You have 50 saved searches. Delete one first." };
  await db.prepare("INSERT INTO saved_searches (id, company_id, user_id, name, query, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(newId("srch"), s.companyId, s.userId, n, q.toString(), now()).run();
  return { ok: true };
}
export async function deleteSavedSearch(db: Db, s: Scope, id: string) {
  await db.prepare("DELETE FROM saved_searches WHERE id = ? AND company_id = ? AND user_id = ?").bind(id, s.companyId, s.userId).run();
  return { ok: true };
}

/** Adds candidates from the bank to a job, skipping anyone already on it. */
export async function addManyToJob(db: Db, s: Scope, jobId: string, candidateIds: string[]) {
  ensure(canManageJobs(s));
  if (!(await canAccessJob(db, s, jobId))) return { error: "Job not found." };
  const t = now();
  const stmts: Stmt[] = [];
  let added = 0;
  for (const id of candidateIds.slice(0, 200)) {
    if (!(await canAccessCandidate(db, s, id))) continue;
    const dup = await db.prepare("SELECT 1 AS x FROM applications WHERE job_id = ? AND candidate_id = ?").bind(jobId, id).first();
    if (dup) continue;
    const appId = newId("app");
    stmts.push(
      db.prepare("INSERT INTO applications (id, company_id, job_id, candidate_id, stage, stage_changed_at, source, created_at) VALUES (?, ?, ?, ?, 'applied', ?, 'cv_bank', ?)").bind(appId, s.companyId, jobId, id, t, t),
      touchStmt(db, s.companyId, id),
    );
    added++;
  }
  if (stmts.length) {
    stmts.push(auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "bank_added_to_job", entity: "job", entityId: jobId, detail: { count: added } }));
    await db.batch(stmts);
  }
  return { ok: true, added, skipped: candidateIds.length - added };
}

export async function tagMany(db: Db, s: Scope, candidateIds: string[], text: string) {
  ensure(canManageJobs(s));
  const tags = parseTags(text);
  if (!tags.length) return { error: "Type a tag of at least two characters." };
  const stmts: Stmt[] = [];
  for (const id of candidateIds.slice(0, 200)) {
    if (!(await canAccessCandidate(db, s, id))) continue;
    stmts.push(...addTagStmts(db, s.companyId, id, tags), ...reindexStmts(db, s.companyId, id));
  }
  if (stmts.length) await db.batch(stmts);
  return { ok: true };
}

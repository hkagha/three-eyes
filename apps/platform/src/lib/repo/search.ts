/**
 * The CV bank's full-text index (SQLite FTS5 on D1). This is the only module that touches
 * candidate_search, so moving to PostgreSQL means rewriting this file only.
 */
import type { Db, Stmt } from "../db";
import type { Scope } from "../scope";
import { candidateFilter } from "./access";

/** Statements that rebuild one candidate's row in the index from the source tables. */
export function reindexStmts(db: Db, companyId: string, candidateId: string): Stmt[] {
  return [
    db.prepare("DELETE FROM candidate_search WHERE candidate_id = ?").bind(candidateId),
    db.prepare(
      `INSERT INTO candidate_search (candidate_id, company_id, name, headline, location, lines, tags, cv_text)
       SELECT c.id, c.company_id, c.name, c.headline, c.location,
              COALESCE((SELECT group_concat(l.title || ' ' || l.organisation, ' ') FROM cv_lines l WHERE l.candidate_id = c.id AND l.company_id = c.company_id), ''),
              COALESCE((SELECT group_concat(t.tag, ' ') FROM candidate_tags t WHERE t.candidate_id = c.id AND t.company_id = c.company_id), ''),
              COALESCE((SELECT d.text_content FROM cv_documents d WHERE d.candidate_id = c.id AND d.company_id = c.company_id ORDER BY d.created_at DESC LIMIT 1), '')
       FROM candidates c WHERE c.id = ? AND c.company_id = ?`,
    ).bind(candidateId, companyId),
  ];
}
export const reindex = (db: Db, companyId: string, candidateId: string) => db.batch(reindexStmts(db, companyId, candidateId));

/**
 * Turns what a recruiter types into a safe FTS5 query. Supports the Boolean search headhunters
 * use: words (all must match, prefixes count), "exact phrases", OR, and -excluded words.
 * Everything is quoted, so FTS syntax typed by accident can't break the query.
 */
export function toMatch(q: string): string | null {
  const tokens = q.match(/-?"[^"]*"|\S+/g) ?? [];
  const pos: string[] = [];
  const neg: string[] = [];
  let pendingOr = false;
  for (const raw of tokens) {
    if (raw === "OR" || raw === "|") { pendingOr = pos.length > 0; continue; }
    if (raw === "AND" || raw === "&") continue;
    const negative = raw.startsWith("-") && raw.length > 1;
    let t = negative ? raw.slice(1) : raw;
    const phrase = t.startsWith('"');
    t = t.replace(/"/g, "").trim();
    // Keep letters, digits and inner punctuation that matters in skills (C#, C++, .NET become words).
    const words = t.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if (!words.length) continue;
    const term = phrase || words.length > 1 ? `"${words.join(" ")}"` : `"${words[0]}"*`;
    if (negative) { neg.push(term); continue; }
    if (pendingOr) { pos[pos.length - 1] = `${pos[pos.length - 1]} OR ${term}`; pendingOr = false; }
    else pos.push(term);
  }
  if (!pos.length) return null;
  let m = pos.map((p) => (p.includes(" OR ") ? `(${p})` : p)).join(" AND ");
  for (const n of neg) m = `(${m}) NOT ${n}`;
  return m;
}

export interface BankQuery {
  q?: string; tag?: string; location?: string; minRating?: number; jobId?: string; stage?: string;
  verified?: boolean; source?: string; addedFrom?: string; addedTo?: string; sort?: "relevance" | "newest" | "rating" | "activity";
  page?: number;
}
export interface BankRow {
  id: string; name: string; email: string; headline: string; location: string; rating: number | null; source: string;
  created_at: string; last_activity_at: string | null; tags: string; jobs: number; lines_verified: number; snippet: string | null;
}
export const PAGE_SIZE = 50;
export const SOURCES: Record<string, string> = {
  added_by_recruiter: "Added by hand", bulk_upload: "Bulk upload", cv_bank: "CV bank upload", email: "Intake email", career_page: "Career page",
};

export function parseBankQuery(u: URLSearchParams): BankQuery {
  const g = (k: string) => (u.get(k) ?? "").trim();
  const sort = g("sort");
  return {
    q: g("q").slice(0, 300), tag: g("tag").toLowerCase(), location: g("location"), minRating: Number(g("rating")) || undefined,
    jobId: g("job"), stage: g("stage"), verified: g("verified") === "1", source: g("source"),
    addedFrom: /^\d{4}-\d{2}-\d{2}$/.test(g("from")) ? g("from") : "", addedTo: /^\d{4}-\d{2}-\d{2}$/.test(g("to")) ? g("to") : "",
    sort: (["relevance", "newest", "rating", "activity"] as const).find((x) => x === sort), page: Math.max(1, Number(g("page")) || 1),
  };
}

export async function searchBank(db: Db, s: Scope, q: BankQuery): Promise<{ rows: BankRow[]; total: number; match: string | null }> {
  const match = q.q ? toMatch(q.q) : null;
  const where: string[] = ["c.company_id = ?"];
  const args: unknown[] = [s.companyId];
  let from = "candidates c";
  if (match) {
    from = "candidate_search fts JOIN candidates c ON c.id = fts.candidate_id";
    where.push("candidate_search MATCH ?", "fts.company_id = ?");
    args.push(match, s.companyId);
  }
  const f = candidateFilter(s, "c.id");
  if (f.sql) { where.push(f.sql.replace(/^ AND /, "")); args.push(...f.args); }
  if (q.tag) { where.push("EXISTS (SELECT 1 FROM candidate_tags t WHERE t.candidate_id = c.id AND t.company_id = c.company_id AND t.tag = ?)"); args.push(q.tag); }
  if (q.location) { where.push("c.location LIKE ? ESCAPE '\\'"); args.push(`%${q.location.replace(/[\\%_]/g, (m) => "\\" + m)}%`); }
  if (q.minRating) { where.push("c.rating >= ?"); args.push(q.minRating); }
  if (q.source && q.source in SOURCES) { where.push("c.source = ?"); args.push(q.source); }
  if (q.addedFrom) { where.push("c.created_at >= ?"); args.push(q.addedFrom); }
  if (q.addedTo) { where.push("c.created_at < date(?, '+1 day')"); args.push(q.addedTo); }
  if (q.verified) where.push("EXISTS (SELECT 1 FROM cv_lines l WHERE l.candidate_id = c.id AND l.company_id = c.company_id AND l.status = 'verified')");
  if (q.jobId || q.stage) {
    const parts = ["a.candidate_id = c.id", "a.company_id = c.company_id"];
    if (q.jobId) { parts.push("a.job_id = ?"); args.push(q.jobId); }
    if (q.stage === "none") where.push("NOT EXISTS (SELECT 1 FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id AND a.stage NOT IN ('rejected','withdrawn'))");
    else { if (q.stage) { parts.push("a.stage = ?"); args.push(q.stage); } where.push(`EXISTS (SELECT 1 FROM applications a WHERE ${parts.join(" AND ")})`); }
  }
  const sort = q.sort ?? (match ? "relevance" : "newest");
  const order =
    sort === "relevance" && match ? "bm25(candidate_search, 0, 0, 10.0, 6.0, 3.0, 4.0, 5.0, 1.0)"
    : sort === "rating" ? "c.rating IS NULL, c.rating DESC, c.created_at DESC"
    : sort === "activity" ? "COALESCE(c.last_activity_at, c.created_at) DESC"
    : "c.created_at DESC";
  const whereSql = where.join(" AND ");
  const total = await db.prepare(`SELECT COUNT(*) AS n FROM ${from} WHERE ${whereSql}`).bind(...args).first<{ n: number }>();
  const offset = ((q.page ?? 1) - 1) * PAGE_SIZE;
  const rows = await db
    .prepare(
      `SELECT c.id, c.name, c.email, c.headline, c.location, c.rating, c.source, c.created_at, c.last_activity_at,
              COALESCE((SELECT group_concat(t.tag, ',') FROM candidate_tags t WHERE t.candidate_id = c.id AND t.company_id = c.company_id), '') AS tags,
              (SELECT COUNT(*) FROM applications a WHERE a.candidate_id = c.id AND a.company_id = c.company_id) AS jobs,
              (SELECT COUNT(*) FROM cv_lines l WHERE l.candidate_id = c.id AND l.company_id = c.company_id AND l.status = 'verified') AS lines_verified,
              ${match ? "snippet(candidate_search, -1, '[[', ']]', ' … ', 14)" : "NULL"} AS snippet
       FROM ${from} WHERE ${whereSql} ORDER BY ${order} LIMIT ? OFFSET ?`,
    )
    .bind(...args, PAGE_SIZE, offset)
    .all<BankRow>();
  return { rows: rows.results, total: Number(total?.n ?? 0), match };
}

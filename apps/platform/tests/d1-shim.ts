/** A D1-compatible adapter over node:sqlite, so repositories run in tests without Cloudflare. */
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Db, Stmt } from "../src/lib/db";

class ShimStmt implements Stmt {
  constructor(private db: DatabaseSync, private sql: string, private params: unknown[] = []) {}
  bind(...values: unknown[]) { return new ShimStmt(this.db, this.sql, values); }
  private p() { return this.params.map((v) => (v === undefined ? null : typeof v === "boolean" ? Number(v) : v)) as never[]; }
  async all<T>() { return { results: this.db.prepare(this.sql).all(...this.p()).map((r) => ({ ...r })) as T[] }; }
  async first<T>() { const r = this.db.prepare(this.sql).get(...this.p()); return (r ? { ...r } : null) as T | null; }
  async run() { const r = this.db.prepare(this.sql).run(...this.p()); return { meta: { changes: Number(r.changes) } }; }
  runSync() { this.db.prepare(this.sql).run(...this.p()); }
}

export function testDb(): Db & { raw: DatabaseSync } {
  const raw = new DatabaseSync(":memory:");
  raw.exec("PRAGMA foreign_keys = ON;");
  const dir = join(import.meta.dirname, "..", "migrations");
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) raw.exec(readFileSync(join(dir, f), "utf8"));
  return {
    raw,
    prepare: (sql: string) => new ShimStmt(raw, sql),
    async batch(stmts: Stmt[]) {
      raw.exec("BEGIN");
      try { for (const s of stmts) (s as ShimStmt).runSync(); raw.exec("COMMIT"); } catch (e) { raw.exec("ROLLBACK"); throw e; }
      return [];
    },
  };
}

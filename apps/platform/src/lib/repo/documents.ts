import { type Db, newId, now } from "../db";
import type { Files } from "../files";
import { type Scope, ensure, canManageJobs } from "../scope";
import { auditStmt } from "./audit";
import { canAccessCandidate } from "./access";
import { reindexStmts } from "./search";
import { cleanText } from "../cv-parse";

export const MAX_CV_BYTES = 10 * 1024 * 1024;
const TYPES: Record<string, { label: string; magic: number[] }> = {
  "application/pdf": { label: "PDF", magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { label: "Word", magic: [0x50, 0x4b, 0x03, 0x04] }, // zip
};
export const CV_ACCEPT = ".pdf,.docx," + Object.keys(TYPES).join(",");

export interface UploadInput { name: string; type: string; bytes: Uint8Array; /** Text the browser extracted, for search. */ text?: string }
export interface CvDocument { id: string; filename: string; mime_type: string; size_bytes: number; created_at: string }

/** Works out the real type from the file's first bytes. The browser's claimed type is not trusted. */
export function sniffCv(bytes: Uint8Array) {
  for (const [mime, t] of Object.entries(TYPES)) if (t.magic.every((b, i) => bytes[i] === b)) return mime;
  return null;
}
export function safeName(name: string) {
  const base = name.split(/[\\/]/).pop() ?? "cv";
  return base.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "cv";
}

export async function uploadCv(db: Db, files: Files, s: Scope, candidateId: string, f: UploadInput): Promise<{ id: string } | { error: string }> {
  ensure(canManageJobs(s));
  if (f.bytes.byteLength === 0) return { error: "Choose a file to upload." };
  if (f.bytes.byteLength > MAX_CV_BYTES) return { error: "The file is larger than 10 MB. Save it as a smaller PDF and try again." };
  const mime = sniffCv(f.bytes);
  if (!mime) return { error: "Upload the CV as a PDF or a Word (.docx) file." };
  if (!(await canAccessCandidate(db, s, candidateId))) return { error: "Candidate not found." };
  const id = newId("doc");
  const key = `companies/${s.companyId}/candidates/${candidateId}/cv/${id}`;
  await files.put(key, f.bytes, { httpMetadata: { contentType: mime } });
  const t = now();
  try {
    await db.batch([
      db.prepare("INSERT INTO cv_documents (id, company_id, candidate_id, storage_key, filename, mime_type, size_bytes, text_content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(id, s.companyId, candidateId, key, safeName(f.name), mime, f.bytes.byteLength, cleanText(f.text ?? ""), t),
      db.prepare("UPDATE candidates SET last_activity_at = ? WHERE id = ? AND company_id = ?").bind(t, candidateId, s.companyId),
      ...reindexStmts(db, s.companyId, candidateId),
      auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "cv_uploaded", entity: "candidate", entityId: candidateId, detail: { document: id } }),
    ]);
  } catch (e) {
    await files.delete(key);
    throw e;
  }
  return { id };
}

export async function listCvDocuments(db: Db, s: Scope, candidateId: string) {
  if (!(await canAccessCandidate(db, s, candidateId))) return [];
  const r = await db.prepare("SELECT id, filename, mime_type, size_bytes, created_at FROM cv_documents WHERE candidate_id = ? AND company_id = ? ORDER BY created_at DESC").bind(candidateId, s.companyId).all<CvDocument>();
  return r.results;
}

/** Opens a stored CV for someone in the owning company. Every opening is logged. */
export async function openCvDocument(db: Db, files: Files, s: Scope, id: string) {
  const d = await db.prepare("SELECT id, candidate_id, storage_key, filename, mime_type FROM cv_documents WHERE id = ? AND company_id = ?").bind(id, s.companyId).first<{ id: string; candidate_id: string; storage_key: string; filename: string; mime_type: string }>();
  if (!d || !(await canAccessCandidate(db, s, d.candidate_id))) return null;
  const obj = await files.get(d.storage_key);
  if (!obj) return null;
  await auditStmt(db, { actor: s.userId, companyId: s.companyId, action: "cv_opened", entity: "candidate", entityId: d.candidate_id, detail: { document: id } }).run();
  return { filename: d.filename, mime: d.mime_type, body: obj.body, size: obj.size };
}

export const fileTypeLabel = (mime: string) => TYPES[mime]?.label ?? "File";

/**
 * Supporting documents a candidate or jobseeker sends with an answer: certificates, diplomas,
 * reference letters. The type is worked out from the file's first bytes, never from its name.
 */
import { newId } from "../db";
import type { Files } from "../files";
import { safeName } from "./documents";

export const MAX_EVIDENCE_BYTES = 10 * 1024 * 1024;
const TYPES: Record<string, { label: string; ext: string; magic: number[] }> = {
  "application/pdf": { label: "PDF", ext: "pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { label: "Word", ext: "docx", magic: [0x50, 0x4b, 0x03, 0x04] },
  "image/jpeg": { label: "Image", ext: "jpg", magic: [0xff, 0xd8, 0xff] },
  "image/png": { label: "Image", ext: "png", magic: [0x89, 0x50, 0x4e, 0x47] },
};
export const EVIDENCE_ACCEPT = ".pdf,.docx,.jpg,.jpeg,.png," + Object.keys(TYPES).join(",");
export const EVIDENCE_HINT = "PDF, Word, JPEG or PNG, up to 10 MB.";

export function sniffEvidence(bytes: Uint8Array) {
  for (const [mime, t] of Object.entries(TYPES)) if (t.magic.every((b, i) => bytes[i] === b)) return mime;
  return null;
}

export interface EvidenceUpload { name: string; bytes: Uint8Array; text?: string }
export interface StoredEvidence { key: string; filename: string; mime: string; size: number; text: string }

/** Checks and stores one document under the given folder. Returns an error to show, or what was stored. */
export async function storeEvidence(files: Files, folder: string, f: EvidenceUpload): Promise<StoredEvidence | { error: string }> {
  if (!f.bytes.length) return { error: "The file is empty." };
  if (f.bytes.length > MAX_EVIDENCE_BYTES) return { error: "The file is larger than 10 MB." };
  const mime = sniffEvidence(f.bytes);
  if (!mime) return { error: `This type of file can't be added. ${EVIDENCE_HINT}` };
  const key = `${folder}/${newId("doc")}.${TYPES[mime].ext}`;
  await files.put(key, f.bytes, { httpMetadata: { contentType: mime } });
  return { key, filename: safeName(f.name), mime, size: f.bytes.length, text: (f.text ?? "").replace(/\s+/g, " ").trim().slice(0, 20_000) };
}

/** A download response that never renders in the browser as a page. */
export async function evidenceResponse(files: Files, key: string, filename: string, mime: string) {
  const obj = await files.get(key);
  if (!obj) return new Response("Not found", { status: 404 });
  return new Response(obj.body, {
    headers: {
      "Content-Type": mime,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}

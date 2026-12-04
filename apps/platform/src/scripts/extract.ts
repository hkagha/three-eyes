/**
 * Reads the text out of a CV in the browser, so the server never parses PDF or Word files.
 * PDF through pdf.js; .docx by unzipping word/document.xml with the browser's own inflater.
 */
const MAX_PAGES = 12;

export async function extractText(file: File | Blob, name = ""): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  try {
    if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return await pdfText(bytes);
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) return await docxText(bytes);
  } catch (e) {
    console.warn("Could not read text from", name, e);
  }
  return "";
}

let pdfjsReady: Promise<typeof import("pdfjs-dist")> | null = null;
function pdfjs() {
  pdfjsReady ??= (async () => {
    const lib = await import("pdfjs-dist");
    const worker = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
    lib.GlobalWorkerOptions.workerSrc = worker;
    return lib;
  })();
  return pdfjsReady;
}

async function pdfText(bytes: Uint8Array) {
  const lib = await pdfjs();
  const task = lib.getDocument({ data: bytes });
  const doc = await task.promise;
  const out: string[] = [];
  for (let p = 1; p <= Math.min(doc.numPages, MAX_PAGES); p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    let line = "";
    for (const it of tc.items as { str?: string; hasEOL?: boolean }[]) {
      if (typeof it.str !== "string") continue;
      line += it.str;
      if (it.hasEOL) { out.push(line); line = ""; } else if (it.str && !it.str.endsWith(" ")) line += " ";
    }
    if (line) out.push(line);
    out.push("");
  }
  await task.destroy();
  return out.join("\n");
}

async function inflateRaw(data: Uint8Array) {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** Finds one file in a zip through its central directory. */
async function unzipEntry(zip: Uint8Array, wanted: string): Promise<Uint8Array | null> {
  const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  let eocd = -1;
  for (let i = zip.length - 22; i >= Math.max(0, zip.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) return null;
  const count = v.getUint16(eocd + 10, true);
  let p = v.getUint32(eocd + 16, true);
  const dec = new TextDecoder();
  for (let n = 0; n < count && p + 46 <= zip.length; n++) {
    if (v.getUint32(p, true) !== 0x02014b50) return null;
    const method = v.getUint16(p + 10, true);
    const csize = v.getUint32(p + 20, true);
    const nameLen = v.getUint16(p + 28, true), extraLen = v.getUint16(p + 30, true), commentLen = v.getUint16(p + 32, true);
    const local = v.getUint32(p + 42, true);
    const name = dec.decode(zip.subarray(p + 46, p + 46 + nameLen));
    if (name === wanted) {
      const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
      const data = zip.subarray(start, start + csize);
      return method === 0 ? data : method === 8 ? inflateRaw(data) : null;
    }
    p += 46 + nameLen + extraLen + commentLen;
  }
  return null;
}

async function docxText(bytes: Uint8Array) {
  const xml = await unzipEntry(bytes, "word/document.xml");
  if (!xml) return "";
  const s = new TextDecoder().decode(xml);
  return s
    .replace(/<w:tab\/>/g, "\t")
    .replace(/<w:br[^>]*\/>/g, "\n")
    .replace(/<\/w:p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}

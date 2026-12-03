import type { Files, StoredObject } from "../src/lib/files";
export function testFiles() {
  const store = new Map<string, { bytes: Uint8Array; type?: string }>();
  const f: Files & { store: typeof store } = {
    store,
    async put(key, value, o) { store.set(key, { bytes: new Uint8Array(value as ArrayBuffer), type: o?.httpMetadata?.contentType }); },
    async get(key): Promise<StoredObject | null> {
      const v = store.get(key);
      if (!v) return null;
      return { body: new Blob([v.bytes]).stream(), httpMetadata: { contentType: v.type }, size: v.bytes.byteLength };
    },
    async delete(key) { store.delete(key); },
  };
  return f;
}

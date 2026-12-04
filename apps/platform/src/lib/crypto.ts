/** Random tokens and hashing for sign-in links and sessions. Only hashes are stored. */
export function randomToken(bytes = 32): string {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export async function sha256(text: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Encrypts a company secret (their own AI key) with the platform key, AES-256-GCM.
 * The platform key is the APP_ENCRYPTION_KEY Worker secret: 32 random bytes, base64.
 */
async function aesKey(secretB64: string) {
  const raw = Uint8Array.from(atob(secretB64), (c) => c.charCodeAt(0));
  if (raw.byteLength !== 32) throw new Error("APP_ENCRYPTION_KEY must be 32 bytes, base64 encoded.");
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}
const b64 = (a: Uint8Array) => btoa(String.fromCharCode(...a));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export async function encryptSecret(plain: string, secretB64: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(secretB64), new TextEncoder().encode(plain)));
  return `v1.${b64(iv)}.${b64(ct)}`;
}
export async function decryptSecret(enc: string, secretB64: string) {
  const [v, iv, ct] = enc.split(".");
  if (v !== "v1" || !iv || !ct) throw new Error("Unknown secret format.");
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await aesKey(secretB64), unb64(ct));
  return new TextDecoder().decode(pt);
}

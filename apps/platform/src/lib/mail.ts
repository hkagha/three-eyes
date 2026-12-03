/**
 * Outgoing email. Messages are written to email_outbox in the same transaction as the action,
 * then delivered from there, so nothing is lost if the provider is briefly unavailable.
 * Provider: Brevo (France), transactional API. Swapping provider means replacing brevoMailer.
 */
import type { Db } from "./db";
import { now } from "./db";

export interface Mail { to: string; subject: string; text: string }
export interface Mailer { send(m: Mail): Promise<{ id: string }> }
export const MAX_ATTEMPTS = 5;

export function brevoMailer(apiKey: string, from: { email: string; name: string }, fetcher: typeof fetch = fetch): Mailer {
  return {
    async send(m) {
      const res = await fetcher("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ sender: from, to: [{ email: m.to }], subject: m.subject, textContent: m.text, tags: ["platform"] }),
      });
      if (res.status !== 201) throw new Error(`Brevo ${res.status}: ${(await res.text()).slice(0, 200)}`);
      const body = (await res.json()) as { messageId?: string };
      return { id: body.messageId ?? "" };
    },
  };
}

/** Sends what is waiting in the outbox, oldest first. Returns how many went out. */
export async function deliverOutbox(db: Db, mailer: Mailer, limit = 10) {
  const r = await db.prepare("SELECT id, to_address, subject, body_text FROM email_outbox WHERE sent_at IS NULL AND attempts < ? ORDER BY created_at LIMIT ?").bind(MAX_ATTEMPTS, limit)
    .all<{ id: string; to_address: string; subject: string; body_text: string }>();
  let sent = 0;
  for (const m of r.results) {
    try {
      const { id } = await mailer.send({ to: m.to_address, subject: m.subject, text: m.body_text });
      await db.prepare("UPDATE email_outbox SET sent_at = ?, provider_id = ?, attempts = attempts + 1, last_error = NULL WHERE id = ?").bind(now(), id, m.id).run();
      sent++;
    } catch (e) {
      await db.prepare("UPDATE email_outbox SET attempts = attempts + 1, last_error = ? WHERE id = ?").bind(String((e as Error).message).slice(0, 500), m.id).run();
    }
  }
  return sent;
}

/**
 * The platform's Worker. Astro serves every web request; this file adds the two handlers Astro
 * doesn't have: email (CVs sent to apply+<code>@threeeyes.work) and the daily scheduled run
 * (retention clean-up and the email outbox), plus a run every ten minutes for the companies' AI work.
 */
import { handle } from "@astrojs/cloudflare/handler";
import type { Db } from "./lib/db";
import type { Files } from "./lib/files";
import { receiveEmail } from "./lib/repo/intake";
import { runRetention } from "./lib/repo/retention";
import { askToKeep } from "./lib/repo/portal";
import { brevoMailer, deliverOutbox } from "./lib/mail";
import { processNext } from "./lib/repo/ai-work";

interface WorkerEnv { DB: Db; FILES: Files; BREVO_API_KEY?: string; MAIL_FROM_EMAIL?: string; MAIL_FROM_NAME?: string; APP_ENCRYPTION_KEY?: string }
interface IncomingEmail {
  from: string; to: string; headers: Headers; raw: ReadableStream; rawSize: number;
  setReject(reason: string): void;
}

export default {
  fetch: handle,

  async email(message: IncomingEmail, env: WorkerEnv) {
    if (message.rawSize > 15 * 1024 * 1024) return message.setReject("The message is too large. Send the CV as a PDF under 10 MB.");
    const raw = new Uint8Array(await new Response(message.raw).arrayBuffer());
    const r = await receiveEmail(env.DB, env.FILES, { to: message.to, from: message.from, subject: message.headers.get("subject") ?? "", raw });
    if ("reject" in r) message.setReject(r.reject);
  },

  async scheduled(controller: { cron: string }, env: WorkerEnv) {
    if (controller.cron !== "0 3 * * *") {
      // Every few minutes: work through the companies' queued AI analyses and online checks.
      const until = Date.now() + 8 * 60_000;
      let done = 0;
      while (Date.now() < until && done < 20) {
        const r = await processNext(env.DB, env.APP_ENCRYPTION_KEY);
        if (!r) break;
        done++;
      }
      if (done) console.log("ai jobs", done);
      if (env.BREVO_API_KEY) await deliverOutbox(env.DB, brevoMailer(env.BREVO_API_KEY, { email: env.MAIL_FROM_EMAIL ?? "no-reply@threeeyes.work", name: env.MAIL_FROM_NAME ?? "Three Eyes" }), 50);
      return;
    }
    const asked = await askToKeep(env.DB, "https://app.threeeyes.work");
    const result = { ...(await runRetention(env.DB, env.FILES)), asked };
    console.log("retention", JSON.stringify(result));
    if (env.BREVO_API_KEY) {
      const mailer = brevoMailer(env.BREVO_API_KEY, { email: env.MAIL_FROM_EMAIL ?? "no-reply@threeeyes.work", name: env.MAIL_FROM_NAME ?? "Three Eyes" });
      await deliverOutbox(env.DB, mailer, 50);
    }
  },
};

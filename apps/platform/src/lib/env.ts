import { env as cfEnv } from "cloudflare:workers";
import type { Db } from "./db";
import type { Files } from "./files";
import { brevoMailer, type Mailer } from "./mail";
interface Bindings { DB: Db; FILES: Files; BREVO_API_KEY?: string; MAIL_FROM_EMAIL?: string; MAIL_FROM_NAME?: string; APP_ENCRYPTION_KEY?: string }
export const env = cfEnv as unknown as Bindings;
export const db = () => env.DB;
export const files = () => env.FILES;
/** Null when no provider key is set (local development shows the link on screen instead). */
export const mailer = (): Mailer | null =>
  env.BREVO_API_KEY ? brevoMailer(env.BREVO_API_KEY, { email: env.MAIL_FROM_EMAIL ?? "no-reply@threeeyes.work", name: env.MAIL_FROM_NAME ?? "Three Eyes" }) : null;
export const appKey = () => env.APP_ENCRYPTION_KEY;

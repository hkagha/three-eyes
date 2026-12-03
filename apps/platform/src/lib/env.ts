import { env as cfEnv } from "cloudflare:workers";
import type { Db } from "./db";
import type { Files } from "./files";
interface Bindings { DB: Db; FILES: Files }
export const env = cfEnv as unknown as Bindings;
export const db = () => env.DB;
export const files = () => env.FILES;

import { env as cfEnv } from "cloudflare:workers";
import type { Db } from "./db";
interface Bindings { DB: Db; FILES?: unknown }
export const env = cfEnv as unknown as Bindings;
export const db = () => env.DB;

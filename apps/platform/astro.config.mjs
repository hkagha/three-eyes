import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  output: "server",
  adapter: cloudflare({ imageService: "passthrough" }),
  trailingSlash: "always",
  security: { checkOrigin: true },
  // Our own sessions live in D1. No Astro session store, so no KV binding (no personal data in KV).
  session: false,
});

// @ts-check
import { defineConfig } from "astro/config";

// Static output for now: runs on Cloudflare Workers static assets (free plan).
// Server routes (jobs, report check, login) arrive with the platform.
export default defineConfig({
  site: "https://threeeyes.work",
  trailingSlash: "always",
  build: { format: "directory" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});

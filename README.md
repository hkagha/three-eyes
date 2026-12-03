# Three Eyes

Design system, website and hiring platform for Three Eyes, threeeyes.work.

Specs live in the project files (`third-eye/`): software requirements, website spec, brand brief, compliance register. They are the source of truth.

## Layout

| Path | What |
|---|---|
| `packages/design-system` | Tokens, base styles, components, logo and icons. Shared by website, platform and PDF report. |
| `apps/web` | Public website. Astro, static output, served from Cloudflare Workers static assets (config: root `wrangler.jsonc`). |
| `apps/platform` | Hiring platform. Astro server output on Cloudflare Workers with D1 (`DB`) and R2 (`FILES`), both created with EU jurisdiction. Schema in `migrations/`, local demo data in `seed/demo.sql`. |
| `scripts/copy-lint.mjs` | Checks copy against the banned words and patterns list. |

## Commands

```sh
pnpm install
pnpm dev          # website at http://localhost:4321
pnpm build
pnpm copy:lint

# platform
pnpm --filter @three-eyes/platform db:migrate:local
pnpm --filter @three-eyes/platform db:seed:local
pnpm dev:platform   # http://localhost:4322, sign in as demo.admin@example.com
pnpm test:platform
```

## Rules that apply to every change

- Copy: no banned words or patterns (see `scripts/copy-lint.mjs` and the website spec). No invented numbers, logos, quotes or testimonials. Unknown facts are written as `[REAL DATA NEEDED: ...]` or `[LAWYER: ...]` and render as visible placeholders.
- Languages: nine languages (en, sv, fi, no, da, et, lv, lt, pl). Each is written by a native copywriter; nothing is machine translated. Until a language exists, its pages show English with a notice and `noindex`.
- Accessibility: WCAG 2.2 AA. Status is never shown by colour alone.
- Hosting: Cloudflare free plan during the build. Every D1 database and R2 bucket is created with `jurisdiction=eu`. No personal data in KV. Data access via standard SQL and the S3 API, so it can move to a Swedish cloud later.

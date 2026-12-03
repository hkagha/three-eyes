// Checks copy files against the banned list in website-spec.md ("Premium quality standard").
// Runs in CI and later as a CMS pre-publish check. Exit code 1 on any hit.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = "apps/web/src/content/copy";
const banned = [
  /\bunlock/i, /\belevat/i, /\bseamless/i, /\brevolutioni[sz]/i, /\bempower/i, /game[- ]changer/i,
  /cutting[- ]edge/i, /\bleverag/i, /\bsupercharg/i, /\bharness/i, /\bdelve/i, /\brobust/i,
  /\beffortless/i, /next[- ]level/i, /fast[- ]paced world/i, /best[- ]in[- ]class/i, /world[- ]class/i,
  /not just .{1,40} but /i, /!(?!=)/, /—/, /(?<!not a )\bguarantee[ds]?\b(?! about)/i, /\bcertified\b/i,
  /we take (full )?responsibility/i,
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u,
];
let hits = 0;
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  readFileSync(join(dir, f), "utf8").split("\n").forEach((line, i) => {
    if (line.trim().startsWith("*") || line.trim().startsWith("//")) return;
    for (const re of banned) {
      if (re.test(line)) {
        hits++;
        console.log(`${f}:${i + 1}  ${re}  ${line.trim().slice(0, 100)}`);
      }
    }
  });
}
// Rhetorical-question headlines
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  readFileSync(join(dir, f), "utf8").split("\n").forEach((line, i) => {
    if (/(heading|title):\s*".*\?"/.test(line)) { hits++; console.log(`${f}:${i + 1}  question headline  ${line.trim()}`); }
  });
}
console.log(hits ? `\n${hits} copy issue(s).` : "Copy check passed.");
process.exit(hits ? 1 : 0);

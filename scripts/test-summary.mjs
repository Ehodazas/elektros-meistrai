// Runs Playwright and prints only totals + short failure lines. Extra args go to Playwright.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";

const report = ".cache/playwright.json";
mkdirSync(".cache", { recursive: true });
rmSync(report, { force: true }); // never summarize an old run
// Run the CLI through node (no shell), so arguments such as --grep "a|b" arrive intact.
const run = spawnSync(process.execPath, ["node_modules/@playwright/test/cli.js", "test", "--reporter=json", ...process.argv.slice(2)], {
  env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: report },
  stdio: ["ignore", "ignore", "inherit"],
});

if (!existsSync(report)) {
  console.error("Playwright did not produce a report – the tests did not run.");
  process.exit(1);
}
const data = JSON.parse(readFileSync(report, "utf8"));
const { expected, unexpected, flaky, skipped, duration } = data.stats;
console.log(`passed ${expected}, failed ${unexpected}, flaky ${flaky}, skipped ${skipped} (${Math.round(duration / 1000)} s)`);
for (const e of data.errors ?? []) console.log("ERROR", e.message?.slice(0, 300));

const walk = (s) => {
  (s.suites ?? []).forEach(walk);
  for (const spec of s.specs ?? [])
    for (const t of spec.tests)
      if (t.status === "unexpected") {
        const msg = (t.results.at(-1)?.error?.message ?? "").replace(/\x1b\[[0-9;]*m/g, "").split("\n").filter((l) => l.trim()).slice(0, 6).join(" | ");
        console.log(`✘ [${t.projectName}] ${spec.title}: ${msg.slice(0, 320)}`);
      }
};
data.suites.forEach(walk);
process.exit(run.status ?? 1);

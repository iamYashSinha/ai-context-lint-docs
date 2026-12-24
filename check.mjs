import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const paths = [
  "/",
  ...JSON.parse(readFileSync("dist/search.json", "utf8")).map(
    (p) => "/" + p.id + "/",
  ),
];
assert.ok(existsSync("dist/analytics.js"));
assert.ok(existsSync("dist/speed-insights.js"));
for (const page of paths) {
  const html = readFileSync("dist" + page + "index.html", "utf8");
  assert.equal(html.match(/<h1>/g)?.length, 1);
  assert.equal(html.split('from "/analytics.js"').length - 1, 1, page);
  assert.equal(html.split('from "/speed-insights.js"').length - 1, 1, page);
  assert.equal(html.match(/injectSpeedInsights\(/g)?.length, 1, page);
  for (const [, href] of html.matchAll(/(?:href|src)="(.*?)"/g)) {
    if (href.startsWith("#"))
      assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
    if (href.startsWith("/")) {
      const [route, fragment] = href.split("#");
      const file = "dist" + route + (route.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(file), href);
      if (fragment) assert.ok(readFileSync(file, "utf8").includes('id="' + fragment + '"'), href);
    }
  }
}
console.log(paths.length + " pages checked");
const search = JSON.parse(readFileSync("dist/search.json", "utf8"));
const budgets = search.find(page => page.id === "budgets");
for (const text of ["--budget 300", "required-over-budget", "no-matches", "budget.unresolvedLocal"]) {
  assert.ok(budgets?.body.includes(text), text);
}
assert.ok(search.find(page => page.id === "cli")?.body.includes("--budget"));
const benchmarks = search.find(page => page.id === "benchmarks");
for (const text of ["11.6%", "13.1%", "uncached", "offline", "buildURL.js"]) {
  assert.ok(benchmarks?.body.includes(text), text);
}
for (const id of ["tasks", "cli"]) {
  assert.ok(search.find(page => page.id === id)?.body.includes("--focus-method"), id);
}
assert.ok(benchmarks.body.includes("150 compatibility"), "Luxon compatibility results");
assert.ok(search.find(page => page.id === "tasks")?.body.includes("ai-context-lint@0.6.0 test-repo"));
assert.ok(benchmarks.body.includes("11,805") && benchmarks.body.includes("29.8%"));
assert.ok(readFileSync("dist/index.html", "utf8").includes("v0.6.0 <span>·</span> Latest release"));
const home = readFileSync("dist/index.html", "utf8");
assert.ok(home.includes('poster="/launch-060.webp"') && existsSync("dist/launch-060.webp"));
assert.ok(home.includes('src="/launch-060.mp4"') && home.includes('preload="none"'));
assert.ok(home.includes('/tasks/#run-the-demo'));
assert.ok(readFileSync("dist/tasks/index.html", "utf8").includes('id="run-the-demo"'));
for (const text of ["978,559", "562,415", "614,064", "Navigation prototype"]) {
  assert.ok(benchmarks.body.includes(text), text);
}
assert.ok(home.includes("Watch demo · 2:36"));
assert.ok(home.includes('<span class="demo-command"><code>npx ai-context-lint .</code>'));
const guide = readFileSync("dist/tasks/index.html", "utf8");
const options = [...home.matchAll(/<option value="(\d+)">([^<]+)<\/option>/g)];
assert.equal(options.length, 12);
for (const [, seconds, label] of options) {
  const [time, name] = label.split(" · ");
  assert.equal(Number(seconds), time.split(":").reduce((t, n) => t * 60 + Number(n), 0));
  assert.ok(guide.includes("<small>" + time + "</small> " + name));
}
assert.ok(guide.includes('/demo-samples.zip'));
for (const text of ["80 agent sessions", "42.5%", "18.6%", "53% reduction", "nine call sites", "94.2%"]) {
  assert.ok((benchmarks.desc + benchmarks.body).includes(text), text);
}

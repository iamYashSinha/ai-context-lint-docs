import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const paths = [
  "/",
  ...JSON.parse(readFileSync("dist/search.json", "utf8")).map(
    (p) => "/" + p.id + "/",
  ),
];
assert.ok(existsSync("dist/analytics.js"));
for (const page of paths) {
  const html = readFileSync("dist" + page + "index.html", "utf8");
  assert.equal(html.match(/<h1>/g)?.length, 1);
  assert.equal(html.split('from "/analytics.js"').length - 1, 1, page);
  for (const [, href] of html.matchAll(/(?:href|src)="(.*?)"/g)) {
    if (href.startsWith("#"))
      assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
    if (href.startsWith("/"))
      assert.ok(
        existsSync("dist" + href + (href.endsWith("/") ? "index.html" : "")),
        href,
      );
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

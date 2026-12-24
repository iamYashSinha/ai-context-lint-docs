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

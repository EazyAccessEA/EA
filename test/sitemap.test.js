// The sitemap page is drawn by hand, so this fails when a new page isn't on the map. Runs against the built public/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8");

test("every page in sitemap.xml is a stop on the sitemap page", () => {
  const main = read("sitemap.html").match(/<main[\s\S]*<\/main>/)[0];
  const routes = [...read("sitemap.xml").matchAll(/<loc>https:\/\/eazyaccess\.org([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  assert.ok(routes.length >= 20);
  assert.deepEqual(routes.filter((r) => r !== "/sitemap" && !main.includes(`href="${r}"`)), []);
});

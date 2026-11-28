// Gates D and E (colour checker plan). Runs against the built public/ (npm test builds first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const OUT = fileURLToPath(new URL("../public/", import.meta.url));
const BUNDLE = join(OUT, "tools/colour-checker/app.js");
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

test("E: the React bundle is built", () => {
  assert.ok(existsSync(BUNDLE), "public/tools/colour-checker/app.js is missing; run npm run build");
});

test("E: React stays under its weight budget (70 KB gzipped)", () => {
  const kb = gzipSync(readFileSync(BUNDLE)).length / 1024;
  assert.ok(kb <= 70, `bundle is ${kb.toFixed(1)} KB gzipped`);
});

test("E: no page except the colour checker loads the bundle", () => {
  const leaks = walk(OUT)
    .filter((f) => f.endsWith(".html") && relative(OUT, f) !== "tools/colour-checker.html")
    .filter((f) => readFileSync(f, "utf8").includes("/tools/colour-checker/"));
  assert.deepEqual(leaks.map((f) => relative(OUT, f)), []);
});

test("D: the bundle needs no inline script and no eval, so the CSP stays as it is", () => {
  const js = readFileSync(BUNDLE, "utf8");
  assert.ok(!/\beval\(|new Function\(/.test(js), "bundle uses eval or new Function");
  const headers = readFileSync(join(OUT, "_headers"), "utf8");
  assert.ok(!/unsafe-eval/.test(headers) && !/script-src[^;]*unsafe-inline/.test(headers), "CSP was loosened");
});

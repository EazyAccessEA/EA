// Gates D and E (colour checker plan). Runs against the built public/ (npm test builds first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

const OUT = fileURLToPath(new URL("../public/", import.meta.url));
const DIR = join(OUT, "tools/colour-checker");
const CHUNKS = existsSync(DIR) ? readdirSync(DIR).filter((f) => /^app-[\w-]+\.js$/.test(f)) : [];
const BUNDLE = join(DIR, CHUNKS[0] ?? "app-missing.js");
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const v = (p) => createHash("sha256").update(readFileSync(join(DIR, p))).digest("hex").slice(0, 10);

test("E: the React bundle is built, as one content-hashed chunk", () => {
  assert.equal(CHUNKS.length, 1, `expected one app-<hash>.js in public/tools/colour-checker, found ${CHUNKS.length}; run npm run build`);
});

test("Cache: the page links versioned app.css and loader.js, and loader.js imports the current React chunk", () => {
  const html = readFileSync(join(OUT, "tools/colour-checker.html"), "utf8");
  assert.ok(html.includes(`href="/tools/colour-checker/app.css?v=${v("app.css")}"`), "app.css link is not versioned with the current file");
  assert.ok(html.includes(`src="/tools/colour-checker/loader.js?v=${v("loader.js")}"`), "loader.js link is not versioned with the current file");
  assert.ok(readFileSync(join(DIR, "loader.js"), "utf8").includes(CHUNKS[0]), "loader.js does not import the built React chunk");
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

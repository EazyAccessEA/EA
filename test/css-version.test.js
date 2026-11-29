// Every page links styles.css with a version string taken from the file itself, so a browser
// never keeps an old stylesheet after a deploy. Runs against the built public/ (npm test builds first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const OUT = fileURLToPath(new URL("../public/", import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const v = createHash("sha256").update(readFileSync(join(OUT, "styles.css"))).digest("hex").slice(0, 10);

test("every page links styles.css with the current file's version", () => {
  const wrong = walk(OUT).filter((f) => f.endsWith(".html"))
    .filter((f) => !readFileSync(f, "utf8").includes(`href="/styles.css?v=${v}"`))
    .map((f) => relative(OUT, f));
  assert.deepEqual(wrong, []);
});

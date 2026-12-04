// The home first screen: what it says must match its own measurements, and its button must reach the audit form.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const far = read("pages/index.html").match(/<section class="far"[\s\S]*?<\/section>/)[0];

test("the big number is the longest of the 12 strips", () => {
  const px = [...far.matchAll(/--p:(\d+)/g)].map((m) => +m[1]);
  assert.equal(px.length, 12);
  assert.deepEqual(px, [...px].sort((a, b) => a - b));
  const screens = (px.at(-1) / 812).toFixed(1);
  assert.match(far, new RegExp(`<b>${screens}</b>`));
  assert.match(far, new RegExp(`Shop 12 of 12: ${screens} screens`));
});

test("the audit button leads to the form, on phones too", () => {
  const [, page, id] = far.match(/class="send" href="\/([^"#]+)#([^"]+)"/);
  assert.match(read(`pages/${page}.html`), new RegExp(`id="${id}"`));
  // Phones swap "Let's talk" links for WhatsApp. Only links to /contact may be swapped.
  assert.match(read("public/main.js"), /:is\(\.talk-pill, \.sticky-talk, a\.accent\)\[href='\/contact'\]/);
});

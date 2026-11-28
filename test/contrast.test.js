// Gates A and B (colour checker plan): bad colour codes are refused, and the maths matches WCAG.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHex, ratio, textOn } from "../lib/contrast.mjs";

test("A: parseHex accepts 6 and 3 digit codes, with or without #, any case", () => {
  assert.equal(parseHex("#F2C230"), "#F2C230");
  assert.equal(parseHex("f2c230"), "#F2C230");
  assert.equal(parseHex("#fc3"), "#FFCC33");
  assert.equal(parseHex("  #FFF "), "#FFFFFF");
});

test("A: parseHex refuses anything that is not a colour code", () => {
  for (const bad of ["red", "#F2C23", "#GGHHII", "#F2C2300", "", "#", null, undefined, 123, "#12345678"])
    assert.equal(parseHex(bad), null, `should refuse ${JSON.stringify(bad)}`);
});

test("A: ratio refuses bad input instead of returning NaN", () => {
  assert.throws(() => ratio("red", "#FFFFFF"));
  assert.throws(() => ratio("#FFFFFF", "#F2C23"));
});

test("B: ratio matches known WCAG pairs", () => {
  assert.equal(ratio("#000000", "#FFFFFF").toFixed(2), "21.00");
  assert.equal(ratio("#FFFFFF", "#000000").toFixed(2), "21.00"); // order does not matter
  assert.equal(ratio("#777777", "#FFFFFF").toFixed(2), "4.48"); // the classic just-fails-AA grey
  assert.equal(ratio("#F2C230", "#FFFFFF").toFixed(2), "1.68");
  assert.equal(ratio("#8F721C", "#FFFFFF").toFixed(2), "4.57");
  assert.equal(ratio("#FFF", "#FFFFFF"), 1);
});

test("B: textOn picks the text colour that reads on every stop (unchanged from build.mjs)", () => {
  assert.equal(textOn(["#F2C230"]), "#141416");
  assert.equal(textOn(["#0E3B33"]), "#FFFFFF");
  assert.equal(textOn(["#D52B1E"]), "#FFFFFF");
});

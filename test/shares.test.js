// The colour checker's promise: each colour fills the share of the page the visitor set.
import { test } from "node:test";
import assert from "node:assert/strict";
import { add, layout, nudge, ranked, remove, MAX, MIN } from "../tools/colour-checker/shares.mjs";

const sum = (cs) => cs.reduce((t, c) => t + c.pct, 0);

// Every way to split 100 into n shares of at least 5, biggest first.
function* splits(n, left = 20, most = 20) {
  if (n === 1) { if (left <= most) yield [left * 5]; return; }
  for (let k = Math.min(most, left - (n - 1)); k * n >= left; k--) for (const r of splits(n - 1, left - k, k)) yield [k * 5, ...r];
}

test("every possible split, 2 to 10 colours, fills exactly its shares with nothing overlapping", () => {
  let count = 0;
  for (let n = MIN; n <= MAX; n++) for (const s of splits(n)) for (const wide of [true, false]) {
    const l = layout(s, wide), at = `${s.join("/")} ${wide ? "wide" : "phone"}`;
    assert.ok(l, `no layout for ${at}`);
    const solid = l.parts.filter((p) => p.i !== undefined), got = s.map(() => 0);
    for (const p of solid) {
      got[p.i] += (100 * p.w * p.h) / (l.W * l.H);
      assert.ok(p.x > -0.01 && p.y > -0.01 && p.x + p.w < l.W + 0.01 && p.y + p.h < l.H + 0.01, `${p.kind} leaves the page at ${at}`);
    }
    for (let i = 1; i < n; i++) assert.ok(Math.abs(got[i] - s[i]) < 0.01, `colour ${i} fills ${got[i]} not ${s[i]} at ${at}`);
    const all = l.parts.filter((p) => p.kind !== "pro" && !(p.kind === "text" && !wide)); // the headphones may sit behind words
    for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
      const [p, q] = [all[a], all[b]];
      const hit = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x) > 0.01 && Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y) > 0.01;
      assert.ok(!hit, `${p.kind} covers ${q.kind} at ${at}`);
    }
    count++;
  }
  assert.ok(count > 200);
});

test("shares always add up to 100, whatever is pressed", () => {
  let cs = [{ pct: 60 }, { pct: 40 }];
  for (let i = 0; i < 2000; i++) {
    const k = (i * 7919) % cs.length, r = (i * 31 + (i >> 3)) % 5;
    cs = r === 0 ? add(cs, {}) : r === 1 ? remove(cs, k) : nudge(cs, k, r % 2 ? 1 : -1);
    assert.equal(sum(cs), 100);
    assert.ok(cs.length >= MIN && cs.length <= MAX && cs.every((c) => c.pct >= 5));
  }
  assert.deepEqual(ranked([{ pct: 10 }, { pct: 80 }, { pct: 10 }]), [1, 0, 2]);
});

// How much of the example shop each colour fills. Shares are whole percentages in steps of 5 that always add up to 100.
export const STEP = 5, MIN = 2, MAX = 10;

const biggest = (cs, not) => cs.reduce((b, c, i) => (i !== not && (b < 0 || c.pct > cs[b].pct) ? i : b), -1);
const move = (cs, from, to, d) => cs.map((c, i) => (i === from ? { ...c, pct: c.pct - d } : i === to ? { ...c, pct: c.pct + d } : c));

// One step more or less for colour i. The biggest other colour gives or takes the difference.
export function nudge(cs, i, dir) {
  const j = biggest(cs, i), [from, to] = dir > 0 ? [j, i] : [i, j];
  return cs[from].pct > STEP ? move(cs, from, to, STEP) : cs;
}
export function add(cs, c) {
  const i = biggest(cs, -1);
  return cs.length >= MAX || cs[i].pct <= STEP ? cs : [...cs.map((x, k) => (k === i ? { ...x, pct: x.pct - STEP } : x)), { ...c, pct: STEP }];
}
export function remove(cs, i) {
  if (cs.length <= MIN) return cs;
  const j = biggest(cs, i);
  return cs.map((c, k) => (k === j ? { ...c, pct: c.pct + cs[i].pct } : c)).filter((_, k) => k !== i);
}

// Biggest share first. That order decides each colour's job on the page.
export const ranked = (cs) => cs.map((_, i) => i).sort((a, b) => cs[b].pct - cs[a].pct || a - b);
export const role = (rank, n) => (rank === 0 ? "Main" : rank === n - 1 ? "Accent" : rank === 1 ? "Second" : "Extra");

// Places the example shop's coloured parts on a page W wide. s = shares, biggest first. Every part but the main colour has
// an exact area, so the main colour is exact too: it is whatever is left. Tries the best-looking arrangement first.
// split: the headphones get their own panel, when the main colour is small. P: margins. bar: a small accent runs across the top.
export function layout(s, wide) {
  for (const [split, P, bar, max] of [[0, 1, 0, 1300], [0, 1, 1, 1300], [0, 0, 0, 1300], [0, 0, 1, 1300], [1, 1, 0, 1700], [1, 1, 1, 1700], [1, 0, 0, 2300], [1, 0, 1, 2300], [0, 0, 0, 9000], [0, 0, 1, 9000]])
    for (let H = wide ? 820 : 700; H < max; H += 10)
      for (const per of wide ? [2, 3, 4, 1] : [2, 1]) { const r = fit(s, wide, H, P && (wide ? 16 : 12), per, bar, split); if (r) return r; }
}

function fit(s, wide, H, P, per, bar, split) {
  const W = wide ? 908 : 350, n = s.length, last = n - 1, parts = [], rows = [], rest = s.map((p) => (p / 100) * W * H);
  const box = (kind, i, x, y, w, h, size) => parts.push({ kind, i, x, y, w, h, size });
  const bw = wide ? 190 : 140, bh = wide ? 54 : 48, pad = wide ? 36 : 20;
  let top = 0, end = H, pic = 0, band = 0;
  rest[last] -= bw * bh;
  if (bar) {
    top = rest[last] / W; rest[last] = 0;
    if (top < 26 || top > 60) return;
    box("bar", last, 0, 0, W, top);
  }
  if (split) { pic = rest[1]; rest[1] = 0; }
  else if (rest[1] > 0) {
    band = wide ? 52 : 44;
    if (rest[1] < 80 * W) band = rest[1] / W;
    if (band < 30) return;
    rest[1] -= band * W;
  }
  // Panels fill up from the foot of the page.
  const left = s.map((_, i) => i).filter((i) => i && rest[i] > 1), gap = P && 12;
  while (left.length) rows.unshift(left.splice(0, per));
  for (const row of rows) {
    const inner = W - 2 * P - gap * (row.length - 1), sum = row.reduce((t, i) => t + rest[i], 0), h = sum / inner;
    if (h < (wide ? 96 : 72)) return;
    end -= h + (end === H ? P : gap);
    let x = P;
    for (const i of row) { const w = (inner * rest[i]) / sum; if (w < (wide ? 150 : 106)) return; box("panel", i, x, end, w, h); x += w + gap; }
  }
  if (rows.length) end -= P;
  if (band) box("band", 1, 0, end -= band, W, band);
  // The hero takes the rest: menu, headline, button and headphones.
  const h = end - top, nav = wide ? 76 : 48;
  let col = W - 2 * pad, room = h, X = wide ? W * 0.47 : W * 0.26, Y = top, w = W - X, size = wide ? 104 : 54;
  if (split && wide) { w = pic / h; X = W - w; col = X - 2 * pad; size = Math.min(size, col / 3.1); if (w < 280 || col < 250) return; box("pic", 1, X, top, w, h); }
  if (split && !wide) { room = pic / W; X = 0; w = W; Y = end - room; if (room < 190) return; box("pic", 1, 0, Y, W, room); }
  const text = size * 1.86, y = wide ? top + nav + (h - nav - text - 28 - bh) / 2 : top + nav - 2;
  if (!wide && !split) { Y = y + text - 14; room = end - Y; }
  if (wide ? h < 440 : split ? Y < y + text + 24 + bh : room < 230) return;
  const d = Math.min(w, room) * 0.98;
  parts.push({ kind: "nav", x: pad, y: top, w: col, h: nav }, { kind: "text", x: pad, y, w: col, h: text, size });
  if (d) parts.push({ kind: "pro", x: X + (w - d) / 2, y: Y + (room - d) / 2, w: d, h: d });
  box("button", last, pad, y + text + (wide ? 28 : 12), bw, bh);
  return { W, H, parts };
}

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
export function role(rank, n) {
  if (rank === 0) return "Background";
  if (n === 2) return "Photo and button";
  if (rank === n - 1) return "Buttons";
  return rank === 1 ? "Photo" : rank === 2 ? "Footer" : "Product";
}

// Places the shop's parts on a page W wide. s = shares, biggest first. Every part but the background has an exact area,
// so the background is exact too: it is whatever is left. Tries the roomiest, shortest page first.
export function layout(s, wide) {
  const W = wide ? 920 : 350, per = wide ? [3, 2] : [2, 1];
  for (const [P, max] of [[wide ? 32 : 20, wide ? 1200 : 1600], [12, wide ? 1600 : 2000], [0, 9000]])
    for (let H = wide ? 820 : 760; H <= max; H += 10)
      for (const k of per) { const r = fit(s, wide, W, H, P, k); if (r) return r; }
}

function fit(s, wide, W, H, P, per) {
  const n = s.length, area = (i) => (s[i] / 100) * W * H, parts = [], two = n === 2;
  const text = Math.max(P, 20), box = (kind, i, x, y, w, h) => parts.push({ kind, i, x, y, w, h });
  // Buttons, plus an offer bar across the top when there's more of that colour than a button needs.
  const last = n - 1, bw = wide ? 190 : W - 2 * text;
  let bh = wide ? 54 : 50, bar = 0;
  if (!two) {
    const a = area(last);
    if (!wide && a <= bw * 66) bh = a / bw;
    else bar = (a - bw * bh) / W;
    if (bh < 44 || (bar && bar < 26)) return null;
    if (bar) box("bar", last, 0, 0, W, bar);
  }
  // Footer, then product rows above it.
  let end = H;
  if (n >= 4) {
    const h = area(2) / W;
    if (h < (wide ? 60 : 84)) return null;
    end -= h; box("footer", 2, 0, end, W, h);
  }
  const cards = []; for (let i = 3; i < last; i++) cards.push(i);
  const gap = P ? 10 : 0, rows = [];
  for (let i = 0; i < cards.length; i += per) rows.push(cards.slice(i, i + per));
  if (rows.length) end -= P;
  for (const row of rows.reverse()) {
    const inner = W - 2 * P - gap * (row.length - 1), sum = row.reduce((t, i) => t + area(i), 0), h = sum / inner;
    if (h < (wide ? 84 : 72)) return null;
    end -= h;
    let x = P;
    for (const i of row) { const w = (inner * area(i)) / sum; if (w < (wide ? 150 : 110)) return null; box("card", i, x, end, w, h); x += w + gap; }
    end -= gap;
  }
  // The hero: menu, photo panel, headline, line and button.
  const photo = area(1) - (two ? bw * bh : 0);
  if (wide) {
    const top = bar + P, room = end - top - P + (rows.length ? gap : 0);
    let h = room, w = photo / h;
    if (w < 260) { w = 260; h = photo / w; }
    const col = W - P - w - text * 2;
    if (room < 360 || h < 120 || col < 300) return null;
    box("photo", 1, W - P - w, top + (room - h) / 2, w, h);
    const size = Math.min(col / 5.5, 92), th = size * 2 + 120;
    const y = top + 56 + Math.max(0, (room - 56 - th) / 2);
    parts.push({ kind: "nav", x: text, y: top, w: col, h: 40 }, { kind: "text", x: text, y, w: col, h: th - bh, size });
    box("button", last, text, y + th - bh, bw, bh);
  } else {
    let h = photo / W, w = W;
    if (h < 150) { h = 150; w = photo / h; }
    if (w < 100) return null;
    const top = bar + 48, free = end - top - h - (148 + bh);
    if (free < 24) return null;
    const pad = Math.min(free / 2, 28), y = top + h + pad;
    parts.push({ kind: "nav", x: text, y: bar, w: W - 2 * text, h: 48 }, { kind: "text", x: text, y, w: W - 2 * text, h: 140, size: 52 });
    box("photo", 1, W - w, top, w, h);
    box("button", last, text, y + 148, bw, bh);
  }
  return { W, H, parts };
}

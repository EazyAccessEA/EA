// WCAG 2 contrast maths, shared by build.mjs (tools tiles) and the colour checker.

// "#abc", "abc", "#AABBCC" or "aabbcc" -> "#AABBCC"; anything else -> null.
export function parseHex(input) {
  if (typeof input !== "string") return null;
  const m = input.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return "#" + h.toUpperCase();
}

function lum(hex) {
  const h = parseHex(hex);
  if (!h) throw new TypeError(`Not a colour code: ${JSON.stringify(hex)}`);
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

// Ink or white text, whichever reads better on every stop of a brand colour or gradient.
export function textOn(stops) {
  const worst = (fg) => Math.min(...stops.map((s) => ratio(s, fg)));
  return worst("#141416") >= worst("#FFFFFF") ? "#141416" : "#FFFFFF";
}

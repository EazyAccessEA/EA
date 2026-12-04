import { useEffect, useState } from "react";
import { parseHex, ratio, textOn } from "../../lib/contrast.mjs";
import { add, layout, MAX, MIN, nudge, ranked, remove, role, STEP } from "./shares.mjs";

const START = [["#F7EBD7", 40], ["#1F4D3A", 20], ["#F2B632", 15], ["#A9CCE3", 10], ["#F3B8A5", 10], ["#C93A29", 5]].map(([hex, pct], key) => ({ key, hex, pct }));
const MORE = ["#CDBDEB", "#9FCFB0", "#FFFFFF", "#141416", "#E8663A", "#2B4C9B", "#F7EBD7", "#1F4D3A", "#F2B632", "#A9CCE3"];
const WIDE = matchMedia("(min-width:700px)");

const fmt = (r) => (Math.floor(r * 100) / 100).toFixed(2); // never round a fail up into a pass
const verdict = (r) => (r >= 4.5 ? "Reads well" : r >= 3 ? "Headings only" : "Too faint");
// "#f2c230 " or "##F2C230" -> "#f2c230"
const tidy = (v) => "#" + v.replace(/[^0-9a-f]/gi, "").slice(0, 6);

function say(hex, rank, n, bg) {
  if (rank === n - 1 && ratio(hex, bg) < 3) return "Hard to spot on your background";
  const t = textOn([hex]);
  return (t === "#FFFFFF" ? "White" : "Black") + " text reads " + (ratio(hex, t) >= 4.5 ? "well" : "only when large");
}

function Card({ c, on, job, note, canRemove, onHex, onStep, onRemove }) {
  const [draft, setDraft] = useState(c.hex);
  const bad = !parseHex(draft);
  const set = (v) => { setDraft(v); const h = parseHex(v); if (h) onHex(h); };
  return (
    <li className={"cc-card" + (on ? " is-on" : "")} data-code={c.hex} style={{ background: c.hex, color: textOn([c.hex]) }}>
      <input className="cc-hex" value={draft} maxLength={9} spellCheck="false" autoComplete="off" aria-label={job + " colour code"} aria-invalid={bad} onFocus={(e) => e.target.select()} onChange={(e) => set(tidy(e.target.value))} onBlur={() => setDraft(c.hex)} />
      <div className="cc-step" role="group" aria-label={"How much of the page is " + c.hex}>
        <button type="button" aria-label="Less" aria-disabled={c.pct <= STEP} onClick={() => onStep(-1)} />
        <output>{c.pct}%</output>
        <button type="button" aria-label="More" onClick={() => onStep(1)} />
      </div>
      <p className="cc-say" role={bad ? "alert" : null}>{bad ? "Use 3 or 6 characters, like #FC3" : <><b>{job}</b>{note}</>}</p>
      <div className="cc-acts">
        <span className="cc-pick">Change<input type="color" value={c.hex} aria-label={"Change " + c.hex} onChange={(e) => set(e.target.value.toUpperCase())} /></span>
        {canRemove && <button type="button" aria-label={"Remove " + c.hex} onClick={onRemove}>Remove</button>}
      </div>
    </li>
  );
}

// A made-up fruit shop. Decorative, so its words and photos live in app.css; the cards say what matters.
function Shop({ colours }) {
  const [wide, setWide] = useState(WIDE.matches);
  useEffect(() => { const f = () => setWide(WIDE.matches); WIDE.addEventListener("change", f); return () => WIDE.removeEventListener("change", f); }, []);
  const { W, H, parts } = layout(colours.map((c) => c.pct), wide);
  const u = (n, of, unit = "%") => (100 * n) / of + unit;
  const bg = colours[0].hex;
  return (
    <div className="cc-shop" aria-hidden="true" style={{ aspectRatio: W + "/" + H, background: bg, color: textOn([bg]) }}>
      {parts.map(({ kind, i, x, y, w, h, size }, k) => {
        const hex = i === undefined ? null : colours[i].hex;
        const small = kind === "card" && h < 130;
        const style = { left: u(x, W), top: u(y, H), width: u(w, W), height: u(h, H), ...(hex && { background: hex, color: textOn([hex]) }) };
        const type = size || (kind === "footer" ? (wide ? Math.min(44, h * 0.42) : 26) : kind === "card" && Math.min(wide ? 30 : 23, w / 6.4));
        if (type) style.fontSize = u(type, W, "cqw");
        return <div key={kind + k} className={`cc-${kind} p${i - 3}${small ? " is-small" : ""}${x > 0 ? " is-in" : ""}`} style={style} />;
      })}
    </div>
  );
}

export default function App() {
  const [cs, setCs] = useState(START);
  const [on, setOn] = useState(1); // the card a phone shows
  const [next, setNext] = useState(START.length);
  const order = ranked(cs), n = cs.length, bg = cs[order[0]].hex;
  const job = (i) => role(order.indexOf(i), n);
  const addOne = () => {
    const more = add(cs, { key: next, hex: MORE.find((h) => !cs.some((c) => c.hex === h)) });
    if (more !== cs) { setCs(more); setOn(n); setNext(next + 1); }
  };
  const drop = (i) => { setCs(remove(cs, i)); setOn(Math.max(0, i - 1)); };
  const all = [...new Set(cs.map((c) => c.hex))];
  const pairs = all.flatMap((a, i) => all.slice(i + 1).map((b) => ({ a, b, r: ratio(a, b) }))).sort((x, y) => y.r - x.r);

  return (
    <><div className="cc">
      <Shop colours={order.map((i) => cs[i])} />
      <div className="cc-dock">
        <div className="cc-row">
          {cs.map((c, i) => <button key={c.key} type="button" className="cc-dot" aria-pressed={i === on} aria-label={job(i) + ", " + c.hex} style={{ background: c.hex }} onClick={() => setOn(i)} />)}
          {n < MAX && <button type="button" className="cc-add" onClick={addOne}>Add<span> a colour</span></button>}
        </div>
        <ul className="cc-cards" aria-label="Your colours">
          {cs.map((c, i) => (
            <Card key={c.key} c={c} on={i === on} job={job(i)} note={say(c.hex, order.indexOf(i), n, bg)} canRemove={n > MIN}
              onHex={(hex) => setCs((x) => x.map((y) => (y.key === c.key ? { ...y, hex } : y)))} onStep={(d) => setCs((x) => nudge(x, i, d))} onRemove={() => drop(i)} />
          ))}
        </ul>
      </div>
      </div>
      <details className="cc-all">{/* outside .cc: the sticky shop would slide over it */}
        <summary>Which colours read on each other?</summary>
        <ul className="cc-pairs">
          {pairs.map((p) => (
            <li key={p.a + p.b}>
              <span className="cc-sample" aria-hidden="true" data-t="Aa" style={{ background: p.b, color: p.a }} />
              <span>{p.a} and {p.b}</span><b>{verdict(p.r)}, {fmt(p.r)}</b>
            </li>
          ))}
        </ul>
      </details></>
  );
}

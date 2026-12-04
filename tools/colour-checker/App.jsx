import { useState } from "react";
import { parseHex, ratio, textOn } from "../../lib/contrast.mjs";
import { add, layout, MAX, MIN, nudge, ranked, remove, role, STEP } from "./shares.mjs";

const START = [["#8FC7E8", 60], ["#12263F", 30], ["#FF7A1A", 10]].map(([hex, pct], key) => ({ key, hex, pct }));
const NAMES = document.getElementById("colour-checker").dataset.names.split(","); // "Deep Navy 12263F"; new colours are taken from the fourth on
export const WIDE = matchMedia("(min-width:700px)");

const far = (hex, n) => [0, 2, 4].reduce((t, i) => t + (parseInt(hex.slice(i + 1, i + 3), 16) - parseInt(n.slice(-6).slice(i, i + 2), 16)) ** 2, 0);
const name = (hex) => NAMES.reduce((b, n) => (far(hex, n) < far(hex, b) ? n : b)).slice(0, -7);
const fmt = (r) => (Math.floor(r * 100) / 100).toFixed(2); // never round a fail up into a pass
const verdict = (r) => (r >= 4.5 ? "Reads well" : r >= 3 ? "Headings only" : "Too faint");
const tidy = (v) => "#" + v.replace(/[^0-9a-f]/gi, "").slice(0, 6);
const paint = (hex) => ({ background: hex, color: textOn([hex]) });

function say(hex) {
  const t = textOn([hex]);
  return (t === "#FFFFFF" ? "white" : "black") + " text reads " + (ratio(hex, t) >= 4.5 ? "well" : "only when large");
}

function Open({ c, job, onHex, onStep, onRemove, onAdd }) {
  const [draft, setDraft] = useState(c.hex);
  const bad = !parseHex(draft);
  const set = (v) => { setDraft(v); const h = parseHex(v); if (h) onHex(h); };
  return (
    <div className="cc-open">
      <p className="cc-say" role={bad ? "alert" : null}>{bad ? "Use 3 or 6 characters, like #FC3" : job + ": " + say(c.hex)}</p>
      <div className="cc-step">
        <button type="button" aria-label="Less" aria-disabled={c.pct <= STEP} onClick={() => onStep(-1)} />
        <output>{c.pct}%</output>
        <button type="button" aria-label="More" onClick={() => onStep(1)} />
      </div>
      <div className="cc-acts">
        <input className="cc-hex" value={draft} maxLength={9} spellCheck="false" autoComplete="off" aria-label="Colour code" aria-invalid={bad} onFocus={(e) => e.target.select()} onChange={(e) => set(tidy(e.target.value))} onBlur={() => setDraft(c.hex)} />
        <span className="cc-pick">Change<input type="color" value={c.hex} aria-label="Change colour" onChange={(e) => set(e.target.value.toUpperCase())} /></span>
        {onRemove && <button type="button" onClick={onRemove}>Remove</button>}
        {onAdd && <button type="button" className="cc-add" onClick={onAdd}>Add</button>}
      </div>
    </div>
  );
}

const Pro = (p) => <div className="cc-pro" {...p}><i /><u><i /><i /><i /><i /><i /></u></div>;

// A made-up headphones shop. Decorative, so its words live in app.css; the cards say what matters.
function Shop({ colours }) {
  const wide = WIDE.matches;
  const { W, H, parts } = layout(colours.map((c) => c.pct), wide);
  const u = (n, of, unit = "%") => (100 * n) / of + unit;
  return (
    <div className="cc-web" aria-hidden="true">
      <div className="cc-shop" style={{ aspectRatio: W + "/" + H, ...paint(colours[0].hex), "--a": colours[0].hex, "--b": colours[1].hex, "--c": colours[colours.length - 1].hex }}>
        {parts.map(({ kind, i, x, y, w, h, size }, k) => {
          const style = { left: u(x, W), top: u(y, H), width: u(w, W), height: u(h, H), ...(i && paint(colours[i].hex)) };
          if (kind === "pro") return <Pro key={k} style={style} />;
          const big = kind === "panel" && i === 1 && w > 420 && h > 200;
          style.fontSize = u(size || (kind === "panel" ? Math.min(wide ? 46 : 26, w / (big ? 13 : 7), h / 3.4) : 16), W, "cqw");
          return <div key={k} className={`cc-${kind} p${i === colours.length - 1 ? 0 : i}`} style={style}>{big && <Pro />}</div>;
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [cs, setCs] = useState(START);
  const [on, setOn] = useState(2); // the open card's key
  const [next, setNext] = useState(3);
  const order = ranked(cs), n = cs.length;
  const more = () => { const x = add(cs, { key: next, hex: "#" + NAMES[next % NAMES.length].slice(-6) }); if (x !== cs) { setCs(x); setOn(next); setNext(next + 1); } };
  const all = [...new Set(cs.map((c) => c.hex))];
  const pairs = all.flatMap((a, i) => all.slice(i + 1).map((b) => ({ a, b, r: ratio(a, b) }))).sort((x, y) => y.r - x.r);
  let depth = n;

  return (
    <><div className="cc">
      <Shop colours={order.map((i) => cs[i])} />
      <div className="cc-dock">
        <ul className={"cc-cards" + (n > 4 ? " is-many" : "")} aria-label="Your colours" style={{ "--n": n }}>
          {order.map((i) => {
            const c = cs[i], open = c.key === on, title = name(c.hex);
            return (
              <li key={c.key} className={open ? "is-on" : null} data-name={title} style={{ ...paint(c.hex), "--d": open ? 0 : --depth }}>
                <button type="button" className="cc-tab" aria-expanded={open} onClick={() => setOn(c.key)}><b>{title}</b><span>{c.pct}%</span></button>
                {open && <Open c={c} job={role(order.indexOf(i), n)} onHex={(hex) => setCs((x) => x.map((y) => (y.key === c.key ? { ...y, hex } : y)))}
                  onStep={(d) => setCs((x) => nudge(x, i, d))} onRemove={n > MIN && (() => { setCs(remove(cs, i)); setOn(cs[i ? i - 1 : 1].key); })} onAdd={n < MAX && more} />}
              </li>
            );
          })}
        </ul>
        {n < MAX && <button type="button" className="cc-more" onClick={more}>Add a colour</button>}
      </div></div>
      <details className="cc-all">{/* outside .cc: the sticky shop would slide over it */}
        <summary>Which colours read on each other?</summary>
        <ul className="cc-pairs">
          {pairs.map((p) => (
            <li key={p.a + p.b}>
              <span className="cc-sample" aria-hidden="true" data-t="Aa" style={{ background: p.b, color: p.a }} />
              <span>{name(p.a)} and {name(p.b)}</span><b>{verdict(p.r)}, {fmt(p.r)}</b>
            </li>
          ))}
        </ul>
      </details></>
  );
}

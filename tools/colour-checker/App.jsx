import { useState, useId } from "react";
import { parseHex, ratio } from "../../lib/contrast.mjs";

const ROLES = { bg: "Background", text: "Text", link: "Links" };
const WHITE = "#FFFFFF";
const BLACK = "#0B0B0C";
// Our own products' colours, as a starting point (same values as build.mjs SITES).
const PRESETS = {
  Flintmere: [["#F2C230", "bg"], ["#141416", "text"], ["#F2C230", "link"]],
  Sagheerah: [["#0E3B33", "bg"], ["#F4EDE4", "text"], ["#0E3B33", "link"]],
  "deeper.tools": [["#D52B1E", "bg"], ["#FFFFFF", "text"], ["#D52B1E", "link"]],
};

const fmt = (r) => (Math.floor(r * 100) / 100).toFixed(2); // never round a fail up into a pass
function grade(r) {
  const body = r >= 7 ? "passes AAA" : r >= 4.5 ? "passes AA" : "fails";
  const head = r >= 4.5 ? "pass AAA" : r >= 3 ? "pass AA" : "fail";
  return { ok: r >= 4.5, text: `Body text ${body}. Headings ${head}.` };
}

// The nearest shade of fg (darker or lighter) that reaches 4.5 on bg.
function suggest(fg, bg) {
  const rgb = [1, 3, 5].map((i) => parseInt(fg.slice(i, i + 2), 16));
  const hex = (v) => "#" + v.map((x) => Math.round(Math.min(255, Math.max(0, x))).toString(16).padStart(2, "0")).join("").toUpperCase();
  for (let k = 1; k <= 100; k++) {
    for (const c of [hex(rgb.map((x) => x * (1 - k / 100))), hex(rgb.map((x) => x + (255 - x) * (k / 100)))])
      if (ratio(c, bg) >= 4.5) return c;
  }
  return null;
}

function Ratio({ r }) {
  return <span className="cc-ratio">{fmt(r)} <span className="cc-slash">/</span> 1</span>;
}

function Chip({ c, onChange, onRemove }) {
  const id = useId();
  const [draft, setDraft] = useState(c.hex);
  const bad = parseHex(draft) === null;
  const commit = (v) => {
    setDraft(v);
    const h = parseHex(v);
    if (h) onChange({ ...c, hex: h });
  };
  return (
    <li className="cc-chip-wrap">
      <div className={"cc-chip" + (bad ? " is-bad" : "")}>
        <input type="color" className="cc-swatch" value={c.hex} aria-label="Pick a colour" onChange={(e) => commit(e.target.value.toUpperCase())} />
        <input id={id} className="cc-hex" value={draft} spellCheck="false" autoComplete="off" aria-label="Colour code" aria-invalid={bad} aria-describedby={bad ? id + "-err" : undefined} onChange={(e) => commit(e.target.value)} onBlur={() => !bad && setDraft(c.hex)} />
        <select className="cc-role" value={c.role} aria-label="What this colour is for" onChange={(e) => onChange({ ...c, role: e.target.value })}>
          {Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button type="button" className="cc-remove" aria-label={`Remove ${c.hex}`} onClick={onRemove}>×</button>
      </div>
      {bad && <p className="cc-err" id={id + "-err"}>That isn't a colour code. Use 3 or 6 characters after the #, like #FC3 or #F2C230. Still showing your last colour.</p>}
    </li>
  );
}

export default function App() {
  const [colours, setColours] = useState([]);
  const [n, setN] = useState(0); // stable keys
  const [allPairs, setAllPairs] = useState(false);

  const add = (hex = "#E8663A", role = "bg") => { setColours((cs) => [...cs, { key: n, hex, role }]); setN(n + 1); };
  const load = (name) => { setColours(PRESETS[name].map(([hex, role], i) => ({ key: n + i, hex, role }))); setN(n + 3); };
  const pick = (role) => colours.find((c) => c.role === role)?.hex;
  const bg = pick("bg"), text = pick("text"), link = pick("link");
  const rows = [
    bg && text && { label: "Text on background", fg: text, bg },
    text && { label: "Header text", fg: WHITE, bg: text },
    link && { label: "Links on white", fg: link, bg: WHITE },
  ].filter(Boolean).map((row) => ({ ...row, r: ratio(row.fg, row.bg) }));
  const fails = rows.filter((row) => row.r < 4.5);
  const unique = [...new Set([...colours.map((c) => c.hex), WHITE])];
  const pairs = unique.flatMap((a, i) => unique.slice(i + 1).map((b) => ({ a, b, r: ratio(a, b) })));
  const one = colours.length === 1 ? colours[0].hex : null;

  return (
    <div className="cc">
      <div className="cc-inputs">
        {colours.length === 0 && (
          <p className="cc-presets">Add a colour, or try ours:{" "}
            {Object.keys(PRESETS).map((p, i) => <span key={p}>{i > 0 && ", "}<button type="button" className="cc-link" onClick={() => load(p)}>{p}</button></span>)}
          </p>
        )}
        <ul className="cc-chips" aria-label="Your colours">
          {colours.map((c) => (
            <Chip key={c.key} c={c} onChange={(nc) => setColours((cs) => cs.map((x) => (x.key === c.key ? nc : x)))} onRemove={() => setColours((cs) => cs.filter((x) => x.key !== c.key))} />
          ))}
        </ul>
        <button type="button" className="cc-add" onClick={() => add(undefined, ["bg", "text", "link"][colours.length % 3])}>+ Add a colour</button>
      </div>

      <div className="cc-preview" aria-hidden="true">
        {bg && text ? (
          <>
            <div className="cc-p-head" style={{ background: text, color: WHITE }}><b>Your business</b><span>Menu</span></div>
            <div className="cc-p-hero" style={{ background: bg, color: text }}>
              <b className="cc-p-h">A heading in your colours</b>
              <span>A paragraph, so you can judge body text as well as big type.</span>
              <span className="cc-p-btn" style={{ background: text, color: bg }}>A button</span>
            </div>
            <div className="cc-p-foot" style={{ color: link || text }}>A link on a white page</div>
          </>
        ) : (
          <p className="cc-p-empty">Your page appears here once you add a background and a text colour.</p>
        )}
      </div>

      <div className="cc-results" aria-live="polite">
        {one && (
          <div className="cc-one">
            <p>{one} against the usual page colours:</p>
            {[["On white", WHITE], ["On black", BLACK]].map(([l, b]) => {
              const r = ratio(one, b);
              return <p key={l} className="cc-one-row" style={{ background: b, color: one }}><span>{l}</span><span className={r < 4.5 ? "cc-fail-on" : ""}><Ratio r={r} /> {r >= 4.5 ? "passes" : "fails"}</span></p>;
            })}
          </div>
        )}
        {rows.map((row) => {
          const g = grade(row.r);
          const fix = !g.ok && suggest(row.fg, row.bg);
          return (
            <div key={row.label} className={"cc-row" + (g.ok ? "" : " is-fail")}>
              <div className="cc-row-top"><span className="cc-row-label">{row.label}</span><Ratio r={row.r} /></div>
              <p className="cc-row-grade">{g.text}</p>
              {fix && (
                <p className="cc-fix"><span className="cc-fix-dot" style={{ background: fix }} />Try <code>{fix}</code>, a {ratio(fix, WHITE) > ratio(row.fg, WHITE) ? "darker" : "lighter"} shade: <Ratio r={ratio(fix, row.bg)} />, passes AA.</p>
              )}
            </div>
          );
        })}
        {pairs.length > 1 && (
          <div className="cc-all">
            <button type="button" className="cc-link cc-all-btn" aria-expanded={allPairs} onClick={() => setAllPairs(!allPairs)}>{allPairs ? "Hide" : "Show"} every pair ({pairs.length})</button>
            {allPairs && (
              <ul className="cc-pairs">
                {pairs.map((p) => (
                  <li key={p.a + p.b}>
                    <span className="cc-sample" aria-hidden="true" style={{ background: p.b, color: p.a }}>Aa</span>
                    <span className="cc-pair-label">{p.a} on {p.b}</span>
                    <Ratio r={p.r} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {rows.length > 0 && (
          <p className="cc-contact">
            {fails.length ? "Want a palette that passes and still looks like you? " : "Planning a site in these colours? "}
            <a href="/contact">{fails.length ? "Tell us your colours" : "Talk to us"}</a>
          </p>
        )}
      </div>
    </div>
  );
}

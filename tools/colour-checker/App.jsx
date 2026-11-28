import { useState, useId, useEffect } from "react";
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
const verdict = (r) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "Large text only" : "Fails");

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

// "##f2c230 " pasted or typed -> "#f2c230"; keeps at most one leading # and 6 hex characters.
const tidy = (v) => { const h = v.replace(/[^0-9a-f]/gi, "").slice(0, 6); return v.trim().startsWith("#") || h ? "#" + h : ""; };

function Chip({ c, onChange, onRemove }) {
  const id = useId();
  const [draft, setDraft] = useState(c.hex);
  const bad = parseHex(draft) === null;
  useEffect(() => { if (parseHex(draft) !== c.hex) setDraft(c.hex); }, [c.hex]); // a fix applied from outside
  const commit = (v) => {
    setDraft(v);
    const h = parseHex(v);
    if (h) onChange({ ...c, hex: h });
  };
  const role = ROLES[c.role].toLowerCase();
  return (
    <li className="cc-chip-wrap">
      <div className={"cc-chip" + (bad ? " is-bad" : "")}>
        <input type="color" className="cc-swatch" value={c.hex} aria-label={`Pick the ${role} colour`} onChange={(e) => commit(e.target.value.toUpperCase())} />
        <input id={id} className="cc-hex" value={draft} maxLength={7} spellCheck="false" autoComplete="off" aria-label={`${ROLES[c.role]} colour code`} aria-invalid={bad} aria-describedby={bad ? id + "-err" : undefined} onFocus={(e) => e.target.select()} onChange={(e) => commit(tidy(e.target.value))} onBlur={() => !bad && setDraft(c.hex)} />
        <select className="cc-role" value={c.role} aria-label="What this colour is for" onChange={(e) => onChange({ ...c, role: e.target.value })}>
          {Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button type="button" className="cc-remove" aria-label={`Remove the ${role} colour, ${c.hex}`} onClick={onRemove}>×</button>
      </div>
      {bad && <p className="cc-err" id={id + "-err"}>That isn't a colour code. Use 3 or 6 characters after the #, like #FC3 or #F2C230. Still showing your last colour.</p>}
    </li>
  );
}

export default function App() {
  const [colours, setColours] = useState([]);
  const [n, setN] = useState(0); // stable keys
  const [allPairs, setAllPairs] = useState(false);
  const [undo, setUndo] = useState(null); // { colours, note } after a suggested shade is applied

  const add = (hex = "#E8663A", role = "bg") => { setColours((cs) => [...cs, { key: n, hex, role }]); setN(n + 1); };
  const load = (name) => { setColours(PRESETS[name].map(([hex, role], i) => ({ key: n + i, hex, role }))); setN(n + 3); };
  const edit = (fn) => { setUndo(null); setColours(fn); };
  const pick = (role) => colours.find((c) => c.role === role)?.hex;
  const bg = pick("bg"), text = pick("text"), link = pick("link");
  // Each row names the colour a fix would change ("adjust") and what it is checked against.
  // One check per colour: a colour checked against two surfaces could be pushed lighter by one
  // fix and darker by the next, with no shade that passes both.
  const rows = [
    bg && text && { label: "Text on background", fg: text, bg, adjust: "text", against: bg },
    link && { label: "Links on white", fg: link, bg: WHITE, adjust: "link", against: WHITE },
  ].filter(Boolean).map((row) => ({ ...row, r: ratio(row.fg, row.bg) }));
  const fails = rows.filter((row) => row.r < 4.5);
  const unique = [...new Set([...colours.map((c) => c.hex), WHITE])];
  const pairs = unique.flatMap((a, i) => unique.slice(i + 1).map((b) => ({ a, b, r: ratio(a, b) }))).sort((x, y) => x.r - y.r);
  const one = colours.length === 1 ? colours[0].hex : null;
  const apply = (role, hex) => {
    setUndo({ colours, note: `${ROLES[role]} now use${role === "link" ? "" : "s"} ${hex}.` });
    setColours((cs) => cs.map((c) => (c.role === role ? { ...c, hex } : c)));
  };
  const summary = rows.length ? (fails.length ? `${fails.length} of ${rows.length} checks fail.` : `All ${rows.length} checks pass.`) : "";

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
            <Chip key={c.key} c={c} onChange={(nc) => edit((cs) => cs.map((x) => (x.key === c.key ? nc : x)))} onRemove={() => edit((cs) => cs.filter((x) => x.key !== c.key))} />
          ))}
        </ul>
        <button type="button" className="cc-add" onClick={() => add(undefined, ["bg", "text", "link"][colours.length % 3])}>+ Add a colour</button>
      </div>

      <div className="cc-results">
        <p className="cc-sr" aria-live="polite">{summary}</p>
        {undo && (
          <p className="cc-applied"><span>{undo.note}</span><button type="button" className="cc-undo" onClick={() => { setColours(undo.colours); setUndo(null); }}>Undo</button></p>
        )}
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
          const adjusted = row.adjust === "text" ? text : link;
          const fix = !g.ok && suggest(adjusted, row.against);
          const role = ROLES[row.adjust].toLowerCase();
          return (
            <div key={row.label} className={"cc-row" + (g.ok ? "" : " is-fail")}>
              <div className="cc-row-top"><span className="cc-row-label">{row.label}</span><Ratio r={row.r} /></div>
              <p className="cc-row-grade">{g.text}{g.ok ? "" : " Too faint for many people to read."}</p>
              {fix && (
                <div className="cc-fix">
                  <p><span className="cc-fix-dot" style={{ background: fix }} />A {ratio(fix, WHITE) > ratio(adjusted, WHITE) ? "darker" : "lighter"} shade of your {role} colour passes: <code>{fix}</code>, {fmt(ratio(fix, row.against))} / 1.</p>
                  <button type="button" className="cc-use" onClick={() => apply(row.adjust, fix)}><span className="cc-fix-dot" style={{ background: fix }} aria-hidden="true" />Use this shade for {role}</button>
                </div>
              )}
            </div>
          );
        })}
        {rows.length > 0 && (fails.length ? (
          <div className="cc-contact is-fail">
            <p>{fails.length === 1 ? "One of your colours fails." : "Some of your colours fail."} We can build a palette that passes and still looks like you.</p>
            <a className="cc-contact-btn" href="/contact">Tell us your colours</a>
          </div>
        ) : (
          <p className="cc-contact">Planning a site in these colours? <a href="/contact">Talk to us</a></p>
        ))}
      </div>

      <div className="cc-preview" aria-hidden="true">
        {bg && text ? (
          <>
            <div className="cc-p-head" style={{ background: text, color: bg }}><b>Your business</b><span>Menu</span></div>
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

      {pairs.length > 1 && (
        <div className="cc-all">
          <button type="button" className="cc-link cc-all-btn" aria-expanded={allPairs} onClick={() => setAllPairs(!allPairs)}>{allPairs ? "Hide" : "Show"} every pair ({pairs.length})</button>
          {allPairs && (
            <ul className="cc-pairs">
              {pairs.map((p) => (
                <li key={p.a + p.b}>
                  <span className="cc-sample" aria-hidden="true" style={{ background: p.b, color: p.a }}>Aa</span>
                  <span className="cc-pair-label">{p.a} on {p.b}</span>
                  <span className="cc-pair-score"><Ratio r={p.r} /><span className={"cc-verdict" + (p.r < 4.5 ? " is-fail" : "")}>{verdict(p.r)}</span></span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

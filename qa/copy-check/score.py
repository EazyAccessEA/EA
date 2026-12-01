"""Score copy checkers against a labelled human/AI set.

Usage: python3 score.py   (reads *.jsonl here; runs every checker whose tool is installed)
A checker "flags" a passage when it says the passage needs work.
"""
import json, glob, os, shutil, subprocess, tempfile

DESLOP = os.path.expanduser("~/.claude/skills/slopmonster/tools/deslop.py")
HERE = os.path.dirname(os.path.abspath(__file__))


def deslop(text):
    r = subprocess.run(["python3", DESLOP, "--text", text], capture_output=True, text=True)
    return r.returncode != 0  # non-zero = below 5/5


def vale(level):
    def run(text):
        with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False) as f:
            f.write(text)
        r = subprocess.run(["vale", "--config", os.path.join(HERE, ".vale.ini"),
                            "--output=JSON", f"--minAlertLevel={level}", f.name],
                           capture_output=True, text=True, cwd=HERE)
        os.unlink(f.name)
        return sum(len(v) for v in json.loads(r.stdout or "{}").values()) > 0
    return run


CHECKERS = {"slopmonster deslop.py": deslop}
if shutil.which("vale") and os.path.exists(os.path.join(HERE, ".vale.ini")):
    CHECKERS["vale-ai-tells (any alert)"] = vale("suggestion")
    CHECKERS["vale-ai-tells (warnings+)"] = vale("warning")

rows = [json.loads(l) for f in sorted(glob.glob(os.path.join(HERE, "*.jsonl"))) for l in open(f)]
groups = {"human": [r for r in rows if r["label"] == "human"],
          "ai (raw)": [r for r in rows if r.get("kind") == "raw"],
          "ai (shipped, cleaned)": [r for r in rows if r.get("kind") == "shipped"]}

results = {}
for name, check in CHECKERS.items():
    flags = {r["id"]: check(r["text"]) for r in rows}
    results[name] = flags
    ai = groups["ai (raw)"] + groups["ai (shipped, cleaned)"]
    line = [f"\n{name}"]
    for g, rs in groups.items():
        n = sum(flags[r["id"]] for r in rs)
        line.append(f"  {g:24s} flagged {n:2d}/{len(rs):2d}")
    tp = sum(flags[r["id"]] for r in ai); fp = sum(flags[r["id"]] for r in groups["human"])
    recall = tp / len(ai) if ai else 0
    fpr = fp / len(groups["human"]) if groups["human"] else 0
    if not groups["human"]:
        verdict = "INCOMPLETE: no human passages, false-alarm rate unknown"
    else:
        verdict = "PASS" if recall >= 0.9 and fpr <= 0.1 else "FAIL"
    line.append(f"  recall on AI {recall:.0%} · false alarms on human {fpr:.0%} · {verdict} (bar: >=90% / <=10%)")
    print("\n".join(line))

json.dump(results, open(os.path.join(HERE, "results.json"), "w"), indent=1)

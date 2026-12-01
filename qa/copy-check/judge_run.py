"""Run slopmonster's judge.sh over the labelled set (sends each passage to OpenAI and Anthropic).
Writes judge-results.jsonl. Exit codes from judge.sh: 0 clean, 1 fault, 65 not 5/5, other = error."""
import json, glob, os, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
JUDGE = os.path.expanduser("~/.claude/skills/slopmonster/tools/judge.sh")
rows = [json.loads(l) for f in sorted(glob.glob(os.path.join(HERE, "*.jsonl")))
        if not f.endswith("judge-results.jsonl") for l in open(f)]


def run(r):
    with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False) as f:
        f.write(r["text"])
    p = subprocess.run([JUDGE, "--allow-proof", f.name], capture_output=True, text=True,
                       env={**os.environ, "TIMEOUT": "240"})
    os.unlink(f.name)
    return {"id": r["id"], "label": r["label"], "kind": r.get("kind", "human"),
            "exit": p.returncode, "out": p.stdout[-1500:], "err": p.stderr[-500:]}


with ThreadPoolExecutor(4) as ex, open(os.path.join(HERE, "judge-results.jsonl"), "w") as out:
    for res in ex.map(run, rows):
        out.write(json.dumps(res) + "\n"); out.flush()
        print(res["id"], res["exit"], flush=True)

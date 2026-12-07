"""Run gaps.sql with LOG10 registered (the sqlite3 CLI here lacks math functions) and print the ranking."""
import math, sqlite3, sys
db = sqlite3.connect(sys.argv[1] if len(sys.argv) > 1 else "appstore.sqlite")
db.create_function("LOG10", 1, lambda x: math.log10(x) if x and x > 0 else None, deterministic=True)
db.executescript(open("gaps.sql").read())
cur = db.execute("SELECT * FROM gap_score")
cols = [d[0] for d in cur.description]
print(" | ".join(cols))
for row in cur:
    print(" | ".join(str(v) for v in row))

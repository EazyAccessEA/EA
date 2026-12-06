"""Gate check for T2 (R1, R2, R3). Exit 1 on any failure.

  ~/.local/share/uv/tools/scrapling/bin/python -I check.py [--db PATH] [--sample N]

R1  ratings in 1.0-5.0 or NULL; review_count an integer >= 0;
    N random listings re-fetched live and compared with the DB
    (rating exact; review count exact, or up by at most 1% for reviews posted since the scrape;
     the count is read two ways: JSON-LD and the visible "Reviews (n)" heading);
    by_shopify = 1 exactly when developer is "Shopify", 0 otherwise.
R2  every stored review 1-3 stars; (app, date, body) unique;
    per app and star, stored rows <= total the filtered page shows (app_neg_totals).
R3  reviews table has no column that could hold a person's or store's name.
"""
import argparse, html, json, os, random, re, sqlite3, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--db", default=os.path.join(HERE, "appstore.sqlite"))
ap.add_argument("--sample", type=int, default=10)
args = ap.parse_args()

con = sqlite3.connect(args.db)
fails = []


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        fails.append(msg)


q = lambda sql, *a: con.execute(sql, a).fetchall()

# ---- R1 ----
bad = q("SELECT handle, rating FROM apps WHERE rating IS NOT NULL AND (typeof(rating) NOT IN ('real','integer') OR rating < 1.0 OR rating > 5.0)")
check(not bad, f"R1 ratings in 1.0-5.0 or NULL (bad: {bad[:5]})")
bad = q("SELECT handle, review_count FROM apps WHERE review_count IS NULL OR typeof(review_count) != 'integer' OR review_count < 0")
check(not bad, f"R1 review_count integer >= 0 (bad: {bad[:5]})")
bad = q("SELECT handle FROM apps WHERE rating IS NULL AND review_count > 0")
check(not bad, f"R1 apps with reviews have a rating (bad: {bad[:5]})")
if "by_shopify" in [r[1] for r in q("PRAGMA table_info(apps)")]:
    bad = q("""SELECT handle, developer, by_shopify FROM apps WHERE by_shopify IS NOT
               (CASE WHEN developer IS NULL THEN NULL WHEN developer = 'Shopify' THEN 1 ELSE 0 END)""")
    check(not bad, f"R1 by_shopify = 1 exactly when developer is 'Shopify' (bad: {bad[:5]})")

# ---- R3 ----
cols = [r[1] for r in q("PRAGMA table_info(reviews)")]
bad = [c for c in cols if re.search(r"name|reviewer|author|store|shop|user|merchant", c, re.I)]
check(not bad, f"R3 reviews has no name/reviewer/author/store column (columns: {cols})")

# ---- R2 ----
bad = q("SELECT app_handle, stars FROM reviews WHERE stars IS NULL OR stars < 1 OR stars > 3")
check(not bad, f"R2 every stored review is 1-3 stars (bad: {bad[:5]})")
bad = q("SELECT app_handle, review_date, count(*) FROM reviews GROUP BY app_handle, review_date, body HAVING count(*) > 1")
check(not bad, f"R2 (app, date, body) unique (dupes: {bad[:5]})")
bad = q("""SELECT r.app_handle, r.stars, count(*) AS n, t.page_total FROM reviews r
           LEFT JOIN app_neg_totals t ON t.handle = r.app_handle AND t.stars = r.stars
           GROUP BY r.app_handle, r.stars HAVING t.page_total IS NULL OR n > t.page_total""")
check(not bad, f"R2 stored per app/star <= page-shown filtered total (bad: {bad[:5]})")
bad = q("SELECT DISTINCT app_handle FROM reviews WHERE app_handle NOT IN (SELECT handle FROM apps)")
check(not bad, f"R2 every review belongs to a known app (orphans: {bad[:5]})")

# ---- R1 live re-fetch ----
if args.sample:
    from scrapling.fetchers import Fetcher
    rows = q("SELECT handle, rating, review_count FROM apps WHERE developer IS NOT NULL")
    random.seed()
    mism = []
    for h, rating, count in random.sample(rows, min(args.sample, len(rows))):
        time.sleep(1.1)
        page = Fetcher.get(f"https://apps.shopify.com/{h}", impersonate="chrome", timeout=40)
        s = page.html_content
        live_r = live_c = None
        for blob in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
            try:
                j = json.loads(blob)
            except ValueError:
                continue
            if isinstance(j, dict) and j.get("@type") == "SoftwareApplication":
                agg = j.get("aggregateRating") or {}
                live_r, live_c = agg.get("ratingValue"), agg.get("ratingCount", 0)
        cut = s.find("More apps like this")
        body = html.unescape(re.sub(r"<[^>]+>", " ", s[: cut if cut > 0 else len(s)]))
        m = re.search(r"Reviews\s*\(\s*([\d,]+)\s*\)", body)
        visible_c = int(m.group(1).replace(",", "")) if m else 0
        # JSON-LD omits aggregateRating for low-rated apps; the hero "Rating x (n)" is the fallback
        hero = re.search(r"Rating\s+([0-9.]+)\s+\((?:([\d,]+)\)|0 Reviews\))", re.sub(r"\s+", " ", body))
        if live_c is None and hero:
            live_c = int(hero.group(2).replace(",", "")) if hero.group(2) else 0
            live_r = float(hero.group(1)) if live_c else None
        live_c = int(live_c or 0)
        ok_r = (live_r is None and rating is None) or (live_r is not None and rating is not None and abs(float(live_r) - rating) < 1e-9)
        ok_c = live_c == visible_c and count <= live_c <= count + max(1, count // 100)
        print(f"  {h}: db=({rating}, {count}) live_jsonld=({live_r}, {live_c}) live_heading={visible_c} {'ok' if ok_r and ok_c else 'MISMATCH'}")
        if not (ok_r and ok_c):
            mism.append(h)
    check(not mism, f"R1 {min(args.sample, len(rows))} random listings re-fetched match DB (mismatch: {mism})")

print(f"\nrows: apps={q('SELECT count(*) FROM apps')[0][0]} reviews={q('SELECT count(*) FROM reviews')[0][0]} "
      f"app_neg_totals={q('SELECT count(*) FROM app_neg_totals')[0][0]}")
print("RESULT:", "FAIL" if fails else "PASS")
sys.exit(1 if fails else 0)

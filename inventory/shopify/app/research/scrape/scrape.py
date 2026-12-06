"""Shopify App Store scraper for T2 (gates R1-R3).

Run with scrapling's interpreter, isolated:
  ~/.local/share/uv/tools/scrapling/bin/python -I scrape.py categories|apps|reviews

Raw HTML is cached in a scratch directory (CACHE env var), never in the project,
because review pages carry reviewer and store names (gate R3).
Only public pages, no login, >=1.1 s between requests.
"""
import html as H, json, math, os, re, sqlite3, sys, time
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB = os.path.join(ROOT, "appstore.sqlite")
CACHE = os.environ.get("CACHE", "/tmp/appstore-cache")
BASE = "https://apps.shopify.com"

# label -> (url, kind). kind: 'cat' = category listing, 'search' = search results (no leaf category exists)
CATEGORIES = [
    ("speed", f"{BASE}/search?q=page+speed+optimization", "search"),
    ("accessibility", f"{BASE}/categories/store-design-site-optimization-accessibility/all", "cat"),
    ("cookie-consent", f"{BASE}/categories/store-design-internationalization-cookie-consent/all", "cat"),
    ("product-options", f"{BASE}/categories/selling-products-custom-products-product-variants/all", "cat"),
    ("sticky-atc", f"{BASE}/search?q=sticky+add+to+cart", "search"),
    ("image-optimisation", f"{BASE}/search?q=image+optimizer", "search"),
    ("seo", f"{BASE}/categories/store-design-site-optimization-seo/all", "cat"),
    ("trust-badges", f"{BASE}/categories/store-design-design-elements-badges-and-icons/all", "cat"),
    ("product-reviews", f"{BASE}/categories/marketing-and-conversion-social-trust-product-reviews/all", "cat"),
    ("size-charts", f"{BASE}/search?q=size+chart", "search"),
    ("back-in-stock", f"{BASE}/search?q=back+in+stock", "search"),
    ("royal-mail", f"{BASE}/search?q=royal+mail", "search"),
    ("shipping-labels", f"{BASE}/categories/orders-and-shipping-shipping-solutions-shipping/all", "cat"),
    ("vat-taxes", f"{BASE}/categories/store-management-finances-taxes/all", "cat"),
    ("app-cleanup-theme-audit", f"{BASE}/search?q=theme+audit+unused+code", "search"),
    ("store-design-top", f"{BASE}/categories/store-design", "cat"),
    ("store-management-top", f"{BASE}/categories/store-management", "cat"),
]
PER_CAT = 24
MAX_APPS_REVIEWED = 60
MIN_REVIEWS = 50
PER_APP_REVIEWS = 60
PER_STAR_TOP = 0  # >0: fixed per-star cap instead of a per-app quota (reviews-top)
UK_EXTRA = ["click-drop-app", "shiptheory"]  # Royal Mail Click & Drop, UK label tool

_last = [0.0]


def now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def fetch(url, frame=None, cache=True):
    os.makedirs(CACHE, exist_ok=True)
    key = os.path.join(CACHE, re.sub(r"[^A-Za-z0-9]+", "_", url)[-200:] + ".html")
    if cache and os.path.exists(key):
        return open(key, encoding="utf-8").read()
    from scrapling.fetchers import Fetcher
    wait = 1.1 - (time.time() - _last[0])
    if wait > 0:
        time.sleep(wait)
    headers = {"Turbo-Frame": frame} if frame else None
    for attempt in range(3):
        try:
            p = Fetcher.get(url, impersonate="chrome", headers=headers, timeout=40)
        except Exception as e:  # network timeout: back off and retry, same as a non-200
            print("retry", url, type(e).__name__, flush=True)
            _last[0] = time.time(); time.sleep(5 * (attempt + 1)); continue
        _last[0] = time.time()
        if p.status == 200:
            break
        if p.status == 404:
            return None
        time.sleep(5 * (attempt + 1))
    else:
        raise RuntimeError(f"failed after 3 tries: {url}")
    s = p.html_content
    if cache:
        open(key, "w", encoding="utf-8").write(s)
    return s


def text(fragment):
    fragment = re.sub(r"<(script|style|svg).*?</\1>", "", fragment, flags=re.S)
    fragment = re.sub(r"<br\s*/?>|</p>", "\n", fragment)
    t = H.unescape(re.sub(r"<[^>]+>", " ", fragment))
    t = re.sub(r"[ \t\r\f\v]+", " ", t)
    return re.sub(r"\s*\n\s*", "\n", t).strip()


def db():
    con = sqlite3.connect(DB)
    con.executescript(
        """
        CREATE TABLE IF NOT EXISTS apps(
          handle TEXT PRIMARY KEY, name TEXT, category TEXT, listing_rank INT,
          rating REAL, review_count INT, price_text TEXT, has_free_plan INT,
          built_for_shopify INT, developer TEXT, launched TEXT, fetched_at TEXT);
        CREATE TABLE IF NOT EXISTS categories(
          category TEXT PRIMARY KEY, url TEXT, kind TEXT, fetched_at TEXT);
        CREATE TABLE IF NOT EXISTS app_categories(
          handle TEXT, category TEXT, listing_rank INT, PRIMARY KEY(handle, category));
        CREATE TABLE IF NOT EXISTS reviews(
          app_handle TEXT, stars INT, review_date TEXT, country TEXT, time_using TEXT,
          body TEXT, fetched_at TEXT, UNIQUE(app_handle, review_date, body));
        CREATE TABLE IF NOT EXISTS app_neg_totals(
          handle TEXT, stars INT, page_total INT, fetched_at TEXT, PRIMARY KEY(handle, stars));
        """
    )
    if "by_shopify" not in [r[1] for r in con.execute("PRAGMA table_info(apps)")]:
        con.execute("ALTER TABLE apps ADD COLUMN by_shopify INT")
    return con


def backfill_by_shopify(con):
    # developer is the JSON-LD "brand" on the listing; Shopify's own apps say exactly "Shopify"
    con.execute("UPDATE apps SET by_shopify = CASE WHEN developer IS NULL THEN NULL WHEN developer = 'Shopify' THEN 1 ELSE 0 END")
    con.commit()


# ---------- category / search listings ----------

def parse_cards(s):
    out = []
    parts = re.split(r'(?=<div class="tw-w-full" data-controller="app-card")', s)
    for part in parts[1:]:
        h = re.search(r'data-app-card-handle-value="([^"]+)"', part)
        link = re.search(r'data-app-card-app-link-value="([^"]+)"', part)
        if not h or h.group(1).startswith("bif:"):  # Shopify built-in feature card, not an app
            continue
        link = H.unescape(link.group(1)) if link else ""
        # skip sponsored placements so rank reflects organic listing order
        if re.search(r"surface_type=[a-z_]*ad\b|search_ad", link):
            continue
        card = part[:12000]
        name = H.unescape(re.search(r'data-app-card-name-value="([^"]*)"', card).group(1))
        rating = re.search(r"([0-9.]+)\s*<span class=\"tw-sr-only\"> out of 5 stars", card)
        total = re.search(r"([0-9,]+) total reviews", card)
        price = None
        m = re.search(r'<span class="">•</span>\s*<span[^>]*>([^<]+)</span>', card)
        if m:
            price = H.unescape(m.group(1)).strip()
        out.append(dict(handle=h.group(1), name=name,
                        card_rating=float(rating.group(1)) if rating else None,
                        card_total=int(total.group(1).replace(",", "")) if total else 0,
                        price_text=price,
                        bfs=1 if "built-for-shopify-badge-container" in card else 0))
    return out


TOP_LEVEL = ["finding-products", "marketing-and-conversion", "orders-and-shipping", "sales-channels",
             "selling-products", "store-design", "store-management"]


def child_slugs(s, slug):
    found = re.findall(r'href="(?:https://apps\.shopify\.com)?/categories/([a-z0-9-]+)(?:/all)?["?]', s)
    return sorted({c for c in found if c.startswith(slug + "-")})


def enumerate_leaves():
    """Walk every category page from the 7 top levels; a leaf is a page that links to no deeper category."""
    leaves, queue, seen = [], list(TOP_LEVEL), set()
    while queue:
        slug = queue.pop(0)
        if slug in seen:
            continue
        seen.add(slug)
        s = fetch(f"{BASE}/categories/{slug}")
        if s is None:
            print("404 category", slug); continue
        kids = [k for k in child_slugs(s, slug) if k not in seen]
        if kids:
            queue.extend(kids)
        elif slug not in TOP_LEVEL:
            leaves.append(slug)
    return sorted(leaves)


def scrape_all_leaves():
    con = db()
    leaves = enumerate_leaves()
    print(len(leaves), "leaf categories")
    for slug in leaves:
        scrape_listing(con, slug, f"{BASE}/categories/{slug}/all", "cat")


def scrape_categories():
    con = db()
    for label, url, kind in CATEGORIES:
        scrape_listing(con, label, url, kind)


def scrape_listing(con, label, url, kind):
        seen, cards, page = set(), [], 1
        while len(cards) < PER_CAT and page <= 3:
            u = url + (("&" if "?" in url else "?") + f"page={page}" if page > 1 else "")
            s = fetch(u, frame="search_page" if kind == "search" else None)
            if s is None:
                print("404", u); break
            got = parse_cards(s)
            new = [c for c in got if c["handle"] not in seen]
            if not new:
                break
            for c in new:
                seen.add(c["handle"]); cards.append(c)
            page += 1
        cards = cards[:PER_CAT]
        con.execute("INSERT OR REPLACE INTO categories VALUES(?,?,?,?)", (label, url, kind, now()))
        for rank, c in enumerate(cards, 1):
            con.execute("INSERT OR REPLACE INTO app_categories VALUES(?,?,?)", (c["handle"], label, rank))
            con.execute(
                """INSERT OR IGNORE INTO apps(handle,name,category,listing_rank,rating,review_count,
                   price_text,has_free_plan,built_for_shopify,fetched_at) VALUES(?,?,?,?,?,?,?,?,?,?)""",
                (c["handle"], c["name"], label, rank, c["card_rating"], c["card_total"], c["price_text"],
                 int(bool(c["price_text"] and re.search(r"^Free|Free plan", c["price_text"]))), c["bfs"], now()))
        con.commit()
        print(f"{label}: {len(cards)} apps", flush=True)


# ---------- app listing pages ----------

def parse_listing(s):
    ld = None
    for blob in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            j = json.loads(blob)
        except ValueError:
            continue
        if isinstance(j, dict) and j.get("@type") == "SoftwareApplication":
            ld = j
    rating = count = None
    dev = None
    if ld:
        agg = ld.get("aggregateRating") or {}
        rating = agg.get("ratingValue")
        count = agg.get("ratingCount")
        dev = ld.get("brand")
    cut = s.find("More apps like this")
    body = text(s[: cut if cut > 0 else len(s)])
    launched = None
    m = re.search(r"Launched\s+([A-Z][a-z]+ \d{1,2}, \d{4})", body)
    if m:
        launched = datetime.strptime(m.group(1), "%B %d, %Y").date().isoformat()
    pricing = None
    m = re.search(r"Pricing\s+(.{3,120}?)\s+(?:Free plan available\s+)?(?:Popular with|Rating|Based in|Highlights)", body)
    if m:
        pricing = m.group(1).strip()
    # JSON-LD drops aggregateRating for low-rated apps (e.g. 1.7 stars), so read the visible hero too
    vis = re.search(r"Rating\s+([0-9.]+)\s+\((?:([\d,]+)\)|0 Reviews\))", body)
    if vis:
        v_r = float(vis.group(1)); v_c = int(vis.group(2).replace(",", "")) if vis.group(2) else 0
        if count is None:
            rating, count = (v_r if v_c else None), v_c
        elif int(count) != v_c or abs(float(rating) - v_r) > 1e-9:
            raise RuntimeError(f"JSON-LD ({rating},{count}) disagrees with page ({v_r},{v_c})")
    if count is None:
        raise RuntimeError("no rating found on listing")
    return dict(rating=float(rating) if rating is not None else None, review_count=int(count),
                developer=dev, launched=launched, pricing=pricing)


def scrape_apps():
    con = db()
    rows = con.execute("SELECT handle FROM apps WHERE developer IS NULL").fetchall()
    for i, (h,) in enumerate(rows, 1):
        s = fetch(f"{BASE}/{h}")
        if s is None:
            print("404", h); continue
        d = parse_listing(s)
        con.execute(
            """UPDATE apps SET rating=?, review_count=?, developer=?, launched=?,
               price_text=COALESCE(?, price_text),
               has_free_plan=CASE WHEN ? LIKE '%Free plan%' OR ? LIKE 'Free%' THEN 1 ELSE has_free_plan END,
               fetched_at=? WHERE handle=?""",
            (d["rating"], d["review_count"], d["developer"] or "", d["launched"], d["pricing"],
             d["pricing"] or "", d["pricing"] or "", now(), h))
        if i % 20 == 0:
            con.commit(); print(i, "/", len(rows), flush=True)
    con.commit()
    backfill_by_shopify(con)


# ---------- negative reviews ----------

DATE_RE = re.compile(r"^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$")


def parse_totals(s):
    t = {}
    for n, star in re.findall(r'aria-label="(\d+) total reviews" href="/[^"?]+/reviews\?ratings%5B%5D=(\d)"', s):
        t[int(star)] = int(n)
    return t


def parse_reviews(s):
    out = []
    for blk in re.split(r'<div data-merchant-review=""', s)[1:]:
        blk = blk.split("data-merchant-review-reply")[0]
        stars = re.search(r'aria-label="(\d) out of 5 stars"', blk)
        body = re.search(r"data-truncate-content-copy[^>]*>(.*?)</div>", blk, re.S)
        # date: first div holding only a date; edited reviews show "Edited <date>" (the edit date)
        date = None
        for d in re.findall(r"<div[^>]*>\s*(?:Edited\s+)?([A-Z][a-z]+ \d{1,2}, \d{4})\s*</div>", blk):
            if DATE_RE.match(d.strip()):
                date = datetime.strptime(d.strip(), "%B %d, %Y").date().isoformat(); break
        # side column: reviewer name span (discarded), then plain <div>country</div>, <div>N using the app</div>
        side = blk[blk.find('data-review-share-link'):] if 'data-review-share-link' in blk else ""
        plain = [text(x) for x in re.findall(r"<div>(.*?)</div>", side, re.S)]
        country = next((p for p in plain if p and "using the app" not in p), None)
        using = next((p for p in plain if "using the app" in p), None)
        if stars and body:
            out.append(dict(stars=int(stars.group(1)), date=date, country=country,
                            time_using=using, body=text(body.group(1))))
    return out


def allocate(totals, quota):
    alloc = {k: 0 for k in totals}
    left = quota
    active = [k for k in sorted(totals) if totals[k] > 0]
    while left > 0 and active:
        share = max(1, left // len(active))
        for k in list(active):
            give = min(share, totals[k] - alloc[k], left)
            alloc[k] += give; left -= give
            if alloc[k] >= totals[k]:
                active.remove(k)
            if left == 0:
                break
    return alloc


def pick_apps(con):
    cats = [c for c, _, _ in CATEGORIES]
    per = {c: [h for (h,) in con.execute(
        """SELECT a.handle FROM app_categories ac JOIN apps a USING(handle)
           WHERE ac.category=? AND a.review_count>=? ORDER BY a.review_count DESC""", (c, MIN_REVIEWS))]
        for c in cats}
    picked = []
    while len(picked) < MAX_APPS_REVIEWED and any(per.values()):
        for c in cats:
            while per[c] and per[c][0] in picked:
                per[c].pop(0)
            if per[c] and len(picked) < MAX_APPS_REVIEWED:
                picked.append(per[c].pop(0))
    # UK-specific shipping apps the brief asks about, added past the cap if round-robin missed them
    for h in UK_EXTRA:
        if h not in picked and con.execute("SELECT 1 FROM apps WHERE handle=? AND review_count>=?", (h, MIN_REVIEWS)).fetchone():
            picked.append(h)
    return picked


def pick_top_unreviewed(con, n=MAX_APPS_REVIEWED):
    return [h for (h,) in con.execute(
        """SELECT handle FROM apps WHERE handle NOT IN (SELECT handle FROM app_neg_totals)
           ORDER BY review_count DESC, handle LIMIT ?""", (n,))]


def scrape_reviews(apps=None, text_skip=()):
    con = db()
    apps = pick_apps(con) if apps is None else apps
    print(len(apps), "apps selected")
    for n, h in enumerate(apps, 1):
        first = fetch(f"{BASE}/{h}/reviews?ratings%5B%5D=1&sort_by=newest&page=1", cache=False)
        if first is None:
            print("404", h); continue
        totals = {k: v for k, v in parse_totals(first).items() if k <= 3}
        for k in (1, 2, 3):
            totals.setdefault(k, 0)
            con.execute("INSERT OR REPLACE INTO app_neg_totals VALUES(?,?,?,?)", (h, k, totals[k], now()))
        if h in text_skip:
            con.commit(); print(f"{n}/{len(apps)} {h} totals={totals} (by Shopify: totals only)", flush=True)
            continue
        alloc = {k: min(PER_STAR_TOP, totals[k]) for k in (1, 2, 3)} if PER_STAR_TOP else allocate(totals, PER_APP_REVIEWS)
        got_total = 0
        for k in (1, 2, 3):
            need, page, kept = alloc[k], 1, 0
            while kept < need:
                url = f"{BASE}/{h}/reviews?ratings%5B%5D={k}&sort_by=newest&page={page}"
                s = first if (k == 1 and page == 1) else fetch(url, cache=False)
                if not s:
                    break
                revs = parse_reviews(s)
                if not revs:
                    break
                for r in revs:
                    if kept >= need:
                        break
                    if r["stars"] != k:
                        raise RuntimeError(f"filter leak: {h} wanted {k} got {r['stars']}")
                    if not r["body"]:
                        continue  # rating-only review, no text to analyse
                    con.execute("INSERT OR IGNORE INTO reviews VALUES(?,?,?,?,?,?,?)",
                                (h, r["stars"], r["date"], r["country"], r["time_using"], r["body"], now()))
                    kept += 1
                page += 1
            got_total += kept
        con.commit()
        print(f"{n}/{len(apps)} {h} totals={totals} kept={got_total}", flush=True)


def scrape_reviews_top():
    """Store-wide: the 60 most-reviewed apps without totals yet; up to 40 newest per 1/2/3-star filter.
    SKIP_SHOPIFY_TEXT=1 records only the page totals for apps by Shopify."""
    global PER_STAR_TOP
    PER_STAR_TOP = 40
    con = db()
    # TOP_N lets an interrupted run finish the rest of the original 60 (done apps drop out of the pick)
    apps = pick_top_unreviewed(con, int(os.environ.get("TOP_N", MAX_APPS_REVIEWED)))
    skip = set()
    if os.environ.get("SKIP_SHOPIFY_TEXT") == "1":
        skip = {h for (h,) in con.execute("SELECT handle FROM apps WHERE by_shopify=1")}
    scrape_reviews(apps, skip)


if __name__ == "__main__":
    {"categories": scrape_categories, "leaves": scrape_all_leaves, "apps": scrape_apps,
     "reviews": scrape_reviews, "reviews-top": scrape_reviews_top,
     "by-shopify": lambda: backfill_by_shopify(db())}[sys.argv[1]]()

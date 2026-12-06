# T1 — inputs (5 Dec 2026)

## Flintmere: what failed (from ~/Projects/Flintmere ADRs 0029, 0031)

- £0 revenue; never a paying third party. 9 real scans in five months; 30 cold emails, 0 replies.
- Embedded app never compiled (`.dockerignore` excluded its own build), no billing code, one working fix.
- Priced £197–£597/month; the app market ceiling for the same job was 5–20× lower (a UK allergen-to-metafields app at $15/month).
- Shopify shipped a free scanner covering part of the job two days after the thesis was ratified.
- The public `products.json` endpoint couldn't see metafield data, so the scanner reported 0% where the data existed. Found by hand-checking one page, not by the tool.
- Gates were written and then not played: ADR 0019 mid-check skipped, ADR 0024 Gate 2 failed unlogged, ADR 0031 G2 forfeited with no approach made.
- Capacity: under 10 hours a week (Flintmere's own figure; confirm it for this app).

Lessons carried into this plan:
1. The demand gate is played before code and closes at its date.
2. Price against what the App Store's top apps charge, not against service fees.
3. Check what Shopify itself ships free in the gap.
4. Any outside-in measurement gets hand-checked against the real page.

## Our audits (inventory/shopify/leads/audits/, 18 files)

Most are **not Shopify shops**. They are migration leads (WooCommerce and others), with a "What changes on Shopify" section. They show what small UK shops get wrong, but they are not evidence of what a Shopify merchant would pay an app for.

Recurring findings (a file counts once if the pattern appears anywhere in it):
- Add to basket 1–4 screens down on a 375×812 phone: 12 of 18.
- axe failures: 12 of 18 (contrast in 7, unnamed buttons in 3, zoom blocked in 2).
- Slow LCP: 15 of 18 mention it.
- 17–34 third-party plugins on the product page: 4 shops counted.
- Cookie banner or pop-up covering the screen on arrival: 4.

## Shopify leads (leads-2026-11-26.csv, 62 rows; owners posting on community.shopify.com)

- About 25 are "traffic but no sales / please review my store". The owner wants a diagnosis.
- About 20 are single theme fixes (menu, grid, padding, fonts). That is service work, not an app.
- 3 are Google Merchant Center "misrepresentation" or shipping-currency problems.
- 2 are "store suddenly slow" or "mobile very slow".
- 1 wants a custom sold-out cart message.
- Country is mostly unknown; only 5 are confirmed UK.

This is the outreach pool for the demand gate, along with any UK Shopify merchants the review data points to.

# T4 — gap ranking and the one to test (5 Dec 2026)

Data: `appstore.sqlite` (365 apps, 17 categories, 1,589 one- to three-star reviews; `check.py` PASS).
Ranking: `python3 -I gaps.py` runs `gaps.sql` (gate R5). The ranking below is its output, unedited.

| category | demand (reviews) | leader's reviews | avg rating | apps <50 reviews | apps with neg data | unhappy share | score |
|---|---|---|---|---|---|---|---|
| royal-mail | 1066 | 212 | 4.67 | 14 | 5 | 0.182 | 23.42 |
| store-management-top | 21187 | 5838 | 4.65 | 0 | 4 | 0.068 | 7.76 |
| size-charts | 14067 | 5382 | 4.89 | 12 | 4 | 0.021 | 2.35 |
| product-options | 24537 | 5382 | 4.95 | 4 | 6 | 0.019 | 2.23 |
| sticky-atc | 6889 | 3094 | 4.92 | 13 | 4 | 0.02 | 2.18 |
| vat-taxes | 3068 | 504 | 4.83 | 10 | 3 | 0.017 | 2.15 |
| image-optimisation | 26534 | 5457 | 4.87 | 6 | 11 | 0.018 | 2.1 |
| shipping-labels | 15514 | 4650 | 4.81 | 2 | 4 | 0.016 | 1.84 |
| store-design-top | 44234 | 8659 | 4.81 | 3 | 8 | 0.014 | 1.65 |
| trust-badges | 9934 | 1851 | 4.84 | 8 | 4 | 0.01 | 1.28 |
| cookie-consent | 4928 | 3151 | 4.58 | 18 | 5 | 0.011 | 1.2 |
| app-cleanup-theme-audit | 1864 | 306 | 4.93 | 13 | 3 | 0.009 | 1.15 |
| speed | 11186 | 3027 | 4.73 | 10 | 5 | 0.01 | 1.13 |
| product-reviews | 78359 | 51120 | 4.87 | 1 | 5 | 0.009 | 0.92 |
| seo | 73452 | 51120 | 4.93 | 1 | 12 | 0.008 | 0.78 |
| accessibility | 4976 | 3151 | 4.83 | 13 | 5 | 0.007 | 0.73 |
| back-in-stock | 22251 | 4532 | 4.92 | 5 | 3 | 0.006 | 0.7 |

Score = log10(demand) × unhappy share × 1/log10(leader's reviews + 10) × 100. Reviews stand in for installs, which Shopify doesn't publish. That is the weakest part of this score.

## Top three, read by hand

1. **Royal Mail Click & Drop order sync.** Royal Mail's own app (`click-drop-app`) has a 1.7 rating, and 78 of its 90 reviews are 1–3 stars. Every one of the 40 most recent reviews is from the UK, and many come from users of 2 to 7 years. They describe one failure: orders stop reaching Click & Drop while the app still shows "connected", and support takes weeks.
   - Quotes: "orders on shopify are being processed but click and drop only list the order as dispached" (Jun 2026); "imports about 80% of our orders, then misses several" (Jul 2025).
   - One reviewer: "Better off just using Shopify Shipping and buying Royal Mail on there" (Feb 2026).
2. **store-management-top.** This scores high only because of Shopify Inbox and Microsoft Clarity, which belong to Shopify and Microsoft. Nothing here for us to fill.
3. **size-charts.** A score of 2.35 means a thin complaint rate (2%) in a crowded field. No gap worth a first app.

Everything below that has unhappy shares of 0.6–2%. The categories our audits pointed at (speed, accessibility, cookie consent, app cleanup) score 0.7–1.2. Shopify also bars numbers of any kind from listings (`shopify-rules.md`), which removes the main selling line of a "speed score" app.

## The one to test: a Royal Mail Click & Drop sync that tells you when an order didn't arrive

Why it fits us:
- It's a UK-only problem.
- The complaint is one narrow, testable failure.
- The complaint has been steady for 18 months.
- A one-person studio can support it, and support is the top complaint across all the negative reviews (28%).

**What could kill it (Skeptic pass):**
- **Two indie apps already target exactly this.**
  - *Postly: Click and Drop Sync*: $9.99/month for up to 500 orders, 5.0 stars, 20 reviews, launched June 2024.
  - *Aislekit*: launched 30 Oct 2026, free plan, 0 reviews. It already claims "missed orders are found every 15 minutes and an email says when one needs you".
  - Zenstores (4.9, 102 reviews) and Shiptheory (5.0, 50) cover it inside broader shipping tools.
- **Market size is unknown, and the hints are small.** Postly has 20 reviews in 30 months.
- **Shopify Shipping may sell Royal Mail labels directly in the UK.** NOT VERIFIED: the carrier list loads only behind JavaScript and a sign-in. The one review that says so is the only evidence. *Check it in your own Shopify admin under Shipping labels. If Royal Mail is there, the whole gap shrinks.*
- **Royal Mail's API terms are unchecked.** NOT VERIFIED: the Click & Drop API docs and terms sit behind a sign-in. Two live apps prove the API exists, not what the terms allow.
- **We would be third in a narrow niche, at a price anchored near $10/month.** Even a good outcome is likely hundreds of pounds a month, not thousands.

Verdict: this is the strongest gap in the data, and it is still a weak one. The demand gate has to decide it, not this table.

# What a UK Shopify shop can't do without (6 Dec 2026)

Two kinds of "can't do without":
- **By use:** what nearly every store installs. Measured from the whole App Store scrape; see `essentials.md` once it's run.
- **By law:** what every UK shop must do, whatever it installs. Listed below.

Gate R4 applies: each line carries a source, or says it wasn't fetched today.

## By law, every UK online shop

| Duty | Applies to | Shopify covers it? | Source |
|---|---|---|---|
| Pre-contract information, 14-day cancellation right, cancellation form, confirmation on a durable medium | every shop selling to consumers at a distance | partly (refund policy template, order emails) | Consumer Contracts Regs 2013, legislation.gov.uk/uksi/2013/3134 (not fetched today) |
| Privacy notice | every shop | policy template generator | UK GDPR Art. 13 (not fetched today) |
| Cookie consent for non-essential cookies | every shop with analytics or ads | built-in cookie banner (Customer Privacy) | PECR reg. 6 (not fetched today; Data (Use and Access) Act 2025 changed some exemptions; check before relying) |
| Company details on the site | limited companies | no | Companies (Trading Disclosures) Regs 2008; E-Commerce Regs 2002 reg. 6 (not fetched today) |
| **No fake reviews, no hiding negative reviews, no undisclosed incentives for reviews** ("banned practices") | every shop that shows reviews | **no** | Banned practices since April 2025 under the DMCC Act 2024. The CMA has 5 open investigations, including Feefo over "treatment of negative reviews" and Pasta Evangelists over discounts for 5-star reviews. gov.uk/government/news/fake-and-misleading-reviews-5-businesses-under-cma-investigation, fetched 2026-12-05 |
| **Subscription contracts regime:** clear pre-contract info, reminders before a trial or 12-month+ contract renews, online exit if signed up online, 14-day cooling-off after renewal | every shop selling subscriptions | **no** | Government response, 2 April 2026: "we anticipate that the regime will commence in spring 2027" (p. 24). assets.publishing.service.gov.uk/media/69cce372a2e82c1bd822d7de/…subscription-contracts-regime.pdf, fetched 2026-12-06 |
| Drip pricing: the total price, including unavoidable fees, shown up front | every shop | mostly, via checkout | DMCC Act 2024; CMA cases in 2026 (StubHub, AA/BSM, viagogo), gov.uk search fetched 2026-12-06 |

The two bold rows are new, apply to many shops, aren't covered by Shopify, and carry CMA fines under its direct enforcement powers (14 businesses under review so far, per the CMA page above).

## What this suggests (hypotheses for the scrape to test)

1. **Reviews.** Nearly every shop shows reviews; product reviews is the second-largest category in our data (78,359 reviews). Shopify's review apps are built to raise the star rating: discounts for reviews, auto-publishing only 4–5 stars. UK law now bans hiding negatives and undisclosed incentives. *Test:* do the leading review apps' settings and default flows already handle this, and do UK merchants mention it?
2. **Subscriptions.** Only shops that sell subscriptions, but the duty has a fixed date (spring 2027), so the need arrives on a deadline. *Test:* do the leading subscription apps (Recharge, Seal, Appstle, Loop, Shopify Subscriptions) already send UK-style renewal reminders and offer online exit?

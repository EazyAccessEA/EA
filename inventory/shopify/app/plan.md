# Shopify App Store app — plan contract (5 Dec 2026)

> **PARKED 6 Dec 2026 (owner).** Research done, no build, no outreach sent. Findings: `research/gaps.md` (best narrow gap: Royal Mail Click & Drop sync, already served by Postly and Aislekit), `research/essentials.md` (store-wide must-haves are held by large apps or Shopify; UK-law angle unfelt (reviews) or blocked by `read_own_subscription_contracts` (subscriptions)), `research/must-haves.md`, `research/shopify-rules.md`. Open choice when resumed: test the Click & Drop app with merchants, or fold the UK-law check (DMCC reviews rules, subscription regime from spring 2027) into Shop Care and the free audit. Data: `research/appstore.sqlite` (1,755 apps, 4,968 negative reviews; `check.py` PASS 6 Dec).

Goal: an app on the Shopify App Store that earns recurring revenue for EAZY ACCESS LTD (partner org 5356032).
Prior attempt: Flintmere (`~/Projects/Flintmere`). Its embedded app never compiled, had no billing code, priced at £197–597 against an app market ceiling 5–20× lower, and its gates were never played (ADRs 0029, 0031). This plan exists so none of that repeats.

**The gate is binding.** No app code is written until the demand gate (G-DEMAND) passes. A gate that arrives unmet closes at its date (Flintmere ADR 0031 §2).

## 0. Ponytail pass

- Does it need to exist? Unknown until G-DEMAND. That is why research and the paid-pilot ask come before any code.
- Reuse before writing: Shopify CLI 3.93.2 template (`shopify app init`) and Flintmere's working GDPR/uninstall webhook handlers, instead of new auth code. Flintmere's app itself is not reused: it never compiled.
- No own database for research: one SQLite file. No dashboard: SQL views.
- Removed: separate marketing site for the app (the App Store listing is the page), and a custom billing system (Shopify Billing API is required anyway).

## 1. Gate map

| Gate | Boundary | Wrong value that could cross silently | Check that fails loudly | Owner |
|---|---|---|---|---|
| R1 | App Store page → SQLite | review count or rating misparsed (e.g. "1.2K" read as 1) | `check.py`: every rating in 1.0–5.0, every review count an int ≥0, 10 random apps re-fetched and compared | T2 |
| R2 | App Store reviews → SQLite | negative-review rows from the wrong filter, or duplicates | `check.py`: every stored review star ≤3, (app, date, text) unique, per-app count ≤ page-reported filtered count | T2 |
| R3 | App Store → our files | reviewers' personal data kept | schema has no reviewer-name column; `check.py` fails if one appears | T2 |
| R4 | Shopify docs → plan | a rule or fee stated from memory, or out of date | every claim in `research/shopify-rules.md` has URL + fetch date; `check-rules.sh` greps for lines without one | T3 |
| R5 | SQLite → gap ranking | ranking edited by hand, not computed | ranking is a SQL view in `gaps.sql`; the report quotes its output verbatim | T4 |
| R6 | our claim → merchant (outreach) | a price, a "you're losing sales" claim, or an unmeasured fact | `check-outreach.sh`: fails on £/$, "losing", "costing you", "lost sales"; each email cites a file in `leads/audits/` or a fresh measurement | T5 |
| G-DEMAND | merchants → build decision | building on "interest" instead of commitment | ≥5 written yes to a **paid** pilot out of ≤40 contacted, by a date set when the emails go out. 0–2 = stop. Recorded in `demand-gate.md` | Owner (sends), T6 (records) |
| B1 | Shopify → app (OAuth, webhooks) | unauthenticated webhook or forged HMAC accepted | test posts a bad-HMAC webhook, expects 401 | build phase |
| B2 | app → Shopify Billing | app usable without an active charge, or charge at wrong price | test: no subscription → paywall; plan price asserted from one constant | build phase |
| B3 | shop data → our storage | data kept after uninstall / shop/redact | test fires `shop/redact` and asserts rows gone | build phase |
| B4 | app → storefront | app slows the shop it claims to help | Lighthouse mobile, 3 runs median, before/after install on dev store: ≤10 point drop | build phase |

## 2. Task graph (research and demand phase)

| Task | One job | Files it owns | Needs | Runs alongside |
|---|---|---|---|---|
| T1 | Read Flintmere record + 20 audits, list recurring shop problems | `research/inputs.md` | — | T2, T3 |
| T2 | Scrape App Store categories + negative reviews into SQLite | `research/appstore.sqlite`, `research/scrape/`, `research/check.py` | — | T1, T3 |
| T3 | Read Shopify app requirements, Built for Shopify, Billing, revenue share | `research/shopify-rules.md`, `research/check-rules.sh` | — | T1, T2 |
| T4 | Score gaps, pick one to test | `research/gaps.sql`, `research/gaps.md` | T1, T2, T3 | — |
| T5 | Draft paid-pilot offer + outreach (humanizer) | `outreach/` , `check-outreach.sh` | T4 | — |
| T6 | Record the demand gate result | `demand-gate.md` | T5 + owner sends | — |

Build-phase graph (plan, Paper design, build, submit) is drawn only after G-DEMAND passes.

## 3. Handover

Each task hands over: files changed, check command, its output, gates closed. A failed gate returns to its owner.

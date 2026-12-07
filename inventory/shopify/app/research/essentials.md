# "What can't any Shopify store do without?" — findings (6 Dec 2026)

Data: `appstore.sqlite` after the store-wide scrape: 1,755 apps over 107 leaf categories, 18 of them made by Shopify. The review fetch for the 60 largest apps was still running when this was written. Store-wide ranking query: see the end of this file.

## What nearly every store installs (most-reviewed apps across the whole store)

| Need | Leading apps (reviews) | Unhappy share (1–3★) | Shopify's own free option |
|---|---|---|---|
| Product reviews | Judge.me 51,120; Loox 10,231; Air Reviews 3,193 | 0.5–2.4% | none |
| Automation | Shopify Flow 16,082 | 6.4% | is Shopify's |
| Ad channels | TikTok 15,947; Facebook & Instagram 5,914; Google 5,664 | 4.2%; **33.1%**; 15.9% | owned by TikTok, Meta, Google |
| Email and pop-ups | Pop Convert 8,659; Ecomsend 7,648; Klaviyo 3,504; Omnisend 3,255 | 0.6–9.9% | Shopify Email, Shopify Messaging |
| Subscriptions | Appstle 9,457; Seal 3,198; Recharge 3,154 | 0.7–6.4% | Shopify Subscriptions |
| Bundles, upsell, page builders | Bundle Deals 7,043; PageFly 5,921; GemPages 4,296 | 0.5–2% | Shopify Bundles |
| SEO and images | Booster 5,457; Avada 4,675 | 1.9–3.2% | none |
| Order tracking | 17TRACK 4,650; ParcelPanel 3,229 | ~1% | built-in order status page |
| Back in stock | several apps at 4,000+ | 0.1–1.2% | none |
| Cookie consent | GDPR Cookie Consent 3,151 | 0.4% | built-in cookie banner |

Reading: every need on this list is held by an app with thousands of reviews and fewer than 1 in 10 unhappy, or by Shopify, Meta, Google or TikTok themselves. The two with real unhappiness (Facebook channel 33%, Google channel 16%) belong to the ad platforms; nobody else can replace them. **The things every store needs are the hardest place for a one-person studio's first app.** The money in essentials has already been claimed.

## The UK-law angle (from `must-haves.md`), tested

1. **Reviews (DMCC banned practices, since April 2025).** In the negative reviews of the review apps, the words "CMA", "DMCC", "fake review", "illegal", "legal" and "compliance" appear **0 times**. Only 6 mention handling negative reviews. Merchants don't feel this risk yet. That is the Flintmere pattern: a duty the buyer isn't asking about (ADR 0029). There's also a platform limit: review apps keep their reviews in their own systems, so another app can't check them without each provider's own API.
2. **Subscriptions (new regime, expected spring 2027).** Blocked by the platform. An app can read only the subscription contracts it created itself (`read_own_subscription_contracts`, which also needs Shopify's approval). [src: https://shopify.dev/docs/api/usage/access-scopes, fetched 2026-12-06] So an add-on can't send UK renewal reminders for Recharge's, Appstle's or Seal's subscribers. Only a full subscription app could. That means competing with Appstle (9,457 reviews), Seal, Recharge and Shopify's own free Subscriptions, which will most likely add the reminders themselves before spring 2027.

## Verdict

Neither the "everyone needs it" angle nor the UK-law angle gives a first app a gap it can hold:
- **Universal needs:** already won by large apps or by Shopify.
- **Legal duties:** either unfelt by merchants (reviews) or locked to the app that owns the data (subscriptions).
- **The best narrow gap stays Royal Mail Click & Drop sync** (`gaps.md`), and two small apps already serve it.

Ranking query used:
```sql
with neg as (select handle, sum(page_total) n from app_neg_totals group by handle)
select a.handle, a.rating, a.review_count, a.by_shopify, round(1.0*neg.n/a.review_count,3) unhappy
from apps a left join neg using(handle) order by a.review_count desc limit 45;
```

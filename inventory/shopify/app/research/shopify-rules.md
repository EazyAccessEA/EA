# Shopify App Store rules and what an app pays (gate R4)

Fetched 2026-12-05 with Scrapling. Every line below ends with its source and fetch date, or says NOT VERIFIED. Shopify pages change; re-fetch before relying on a line older than a month. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

## 1. Revenue share, fees, payouts, tax

### Revenue share

- A registered developer keeps 100% of the first USD 1,000,000 of lifetime gross app revenue and 85% above it (Shopify takes 15%). [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- The USD 1M threshold is lifetime, not annual: it does not reset each year. [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- Only revenue earned on or after 1 January 2025 counts toward the threshold. [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- Revenue share is calculated on gross sales; refunds are not taken into account. [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- The 0% band applies only if, in the prior calendar year, the developer earned under USD 20M through the App Store and (with affiliates) under USD 100M gross company revenue. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Revenue is summed across all apps and all Associated Developer Accounts; failing to link associated accounts breaches the Partner Program Agreement. [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- Registration: a one-time, non-refundable USD 19 App Store Registration Fee per Partner account. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Registration needs the App development and Manage financials permissions (Organization owner or administrator). [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- An unregistered App Developer pays 20% of total revenues for a public app. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Gross App Revenues for a Partner account are set to USD 0.00 when App Store registration completes. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Partner Program Agreement version read: "Last updated February 27, 2026". [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]

### Fees on top of revenue share

- All billing carries a 2.9% processing fee plus applicable sales tax, charged separately from revenue share. [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]
- Regulatory Operating Fee (for local Digital Services Tax) on public app sales to merchants whose business address is in: United Kingdom 2%, Italy 3%, Türkiye 5%, Spain 3%. [src: https://help.shopify.com/en/partners/partner-program/sales-taxes, fetched 2026-12-05]
- Worked example (our arithmetic, not Shopify's): a USD 10/month plan sold to a UK merchant under the 0% band loses 2.9% + 2% = about USD 0.49 to fees, before any tax on our side. [src: https://help.shopify.com/en/partners/partner-program/sales-taxes, fetched 2026-12-05] [src: https://shopify.dev/docs/apps/launch/distribution/revenue-share, fetched 2026-12-05]

### Payouts

- Payouts are made twice a calendar month (two Payment Periods). [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Minimum payout USD 25; a lower balance is held to the next period. [src: https://help.shopify.com/en/partners/partner-program/getting-paid, fetched 2026-12-05]
- Payments are delivered through Hyperwallet. [src: https://help.shopify.com/en/partners/partner-program/getting-paid, fetched 2026-12-05]
- A payout needs a successful merchant payment; failed bills are paid out only after a successful retry. [src: https://help.shopify.com/en/partners/partner-program/getting-paid, fetched 2026-12-05]
- Shopify may withhold payments during fraud, risk or anti-money-laundering checks, or if the Partner hasn't supplied information needed to pay. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Shopify may change fees, fee structure or payment terms with reasonable notice. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Prices are set in USD; merchants billed in GBP and 13 other currencies now see estimated local prices, and earnings are unchanged. [src: https://shopify.dev/changelog/posts/estimated-local-currency-prices, fetched 2026-12-05]

### Tax notes for a UK limited company

- Fees between the parties are exclusive of Taxes, which are added on top. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- Shopify's help page lists charging tax on Shopify fees only for Partners with a contact address in Canada or the United States; the UK is not listed. [src: https://help.shopify.com/en/partners/partner-program/sales-taxes, fetched 2026-12-05]
- Whether EAZY ACCESS LTD owes UK VAT (reverse charge) on Shopify's fees, and how app income counts toward the VAT threshold: NOT VERIFIED (needs HMRC source and the accountant).
- Whether Shopify asks a UK Partner for a tax form before paying out: NOT VERIFIED.

## 2. App Store requirements for a public app

### Platform and billing

- All charges must go through Shopify App Pricing or the Billing API; apps with off-platform billing can't be listed. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Billing must accept, decline and re-request approval on reinstall without errors. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Merchants must be able to upgrade and downgrade plans without contacting support or reinstalling. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- The Partner Program Agreement also requires the Shopify Billing Resource for any merchant charges, unless Shopify agrees otherwise in writing. [src: https://www.shopify.com/partners/terms, fetched 2026-12-05]
- App and listing must contain only factual information; fake reviews or false purchase notifications are prohibited. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- No incentives for reviews and no withholding features in exchange for reviews; ask in neutral language only. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Apps that connect merchants to agencies and freelancers cannot be listed. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- An app must not be identical to another app you have published. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

### Embedded app, session tokens, APIs

- An embedded app must work without third-party cookies or local storage, including in Chrome incognito (session tokens). [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Apps must use the latest App Bridge, with `app-bridge.js` loaded before any other script tag. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Off-platform features must be integrated in the Shopify admin (consistent embedded experience). [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Since 1 April 2025 all new public apps must use the GraphQL Admin API only; REST Admin is legacy. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Apps that don't use any Shopify API are not permitted. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- The app must have a UI merchants can interact with. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

### OAuth and installation

- Install must start from a Shopify-owned surface; never ask for a myshopify.com URL or shop domain. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- OAuth must run immediately after install and after reinstall, before any UI is usable, then redirect to the app UI. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Valid TLS certificate required. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Public apps must use expiring offline access tokens; non-expiring ones are not permitted. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Request only necessary scopes; Shopify may ask for proof a scope is needed. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

### Mandatory compliance (GDPR) webhooks

- Every App Store app must subscribe to `customers/data_request`, `customers/redact` and `shop/redact`, even if it stores no personal data. [src: https://shopify.dev/docs/apps/build/privacy-law-compliance, fetched 2026-12-05]
- A request with an invalid HMAC must get `401 Unauthorized`; valid requests get a 200-series response. [src: https://shopify.dev/docs/apps/build/privacy-law-compliance, fetched 2026-12-05]
- The requested action must be completed within 30 days. [src: https://shopify.dev/docs/apps/build/privacy-law-compliance, fetched 2026-12-05]
- `shop/redact` arrives 48 hours after uninstall; Merchant Data must be deleted within 30 days of uninstall. [src: https://shopify.dev/docs/apps/build/privacy-law-compliance, fetched 2026-12-05] [src: https://www.shopify.com/legal/api-terms, fetched 2026-12-05]
- Missing or non-responding compliance webhooks mean rejection. [src: https://shopify.dev/docs/apps/build/privacy-law-compliance, fetched 2026-12-05]
- Data a public app captures via the online store or POS must be synced back to the merchant's Shopify store, and the developer needs its own privacy policy. [src: https://www.shopify.com/legal/api-terms, fetched 2026-12-05]
- API License and Terms version read: "Last updated on: October 7, 2026". [src: https://www.shopify.com/legal/api-terms, fetched 2026-12-05]

### Listing rules

- App icon: 1200 x 1200 px, JPEG or PNG. [src: https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review, fetched 2026-12-05]
- Screenshots and feature images: 1600 x 900 px (16:9); 3 to 6 desktop screenshots with at least one of the app UI; alt text. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices, fetched 2026-12-05]
- App name: 30 characters maximum; introduction 100 characters; details 500 characters; features up to 80 characters each. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices, fetched 2026-12-05]
- No statistics or data anywhere in listing text or images, verifiable or not; no guarantees; avoid "the first", "the best", "the only". [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- No reviews or testimonials in the listing or images. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Pricing only in the Pricing details section, never in images or the icon; include trial length and charge details. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- No Shopify trademarks in icon, banner or screenshots; screenshots show the real UI, without browser windows or desktop backgrounds. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Name must be unique, lead with your own brand identifier, and match between Dev Dashboard and submission form. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Don't reference your other apps and services in listing content. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Submission needs a demo screencast (English or English subtitles), working test credentials without 2FA/SSO, and an emergency developer contact. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Select "Merchant must have online store" if the app embeds features in the Online Store. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

### Review process, limits and timelines

- Statuses: Draft, Submitted, (Paused), Reviewed, Published; approved listings are visible by default. [src: https://shopify.dev/docs/apps/launch/app-store-review/review-process, fetched 2026-12-05]
- Only one new app can be in review at a time. [src: https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review, fetched 2026-12-05]
- Each published app needs 10 or more paid installs before you can submit the next new app. [src: https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review, fetched 2026-12-05]
- Rejected submissions get escalating cooldowns; each extra cooldown is longer than the last. [src: https://shopify.dev/changelog/posts/shopify-app-store-submission-requirements-build-grow-then-expand, fetched 2026-12-05]
- Identity verification is required before submitting a new app (since 10 November 2026). [src: https://shopify.dev/changelog/posts/shopify-app-store-submission-requirements-build-grow-then-expand, fetched 2026-12-05]
- Apps published 6 months or more with no active installs move back to Draft. [src: https://shopify.dev/docs/apps/launch/app-store-review/app-quality-checks, fetched 2026-12-05]
- Quality checks: no response within 7 days means demotion; changes not made within 30 days may mean unpublishing; a delisted app has a 90-day cooldown before resubmitting. [src: https://shopify.dev/docs/apps/launch/app-store-review/app-quality-checks, fetched 2026-12-05]
- Typical review duration in days or weeks: NOT VERIFIED (none of the fetched review pages states one).
- Common rejection reasons: inaccurate pricing or no plan switching or off-platform billing; no immediate OAuth redirect or broken reinstall; switching between embedded and non-embedded; 404/500 errors; missing test instructions or credentials; theme changes not via theme app extensions. [src: https://shopify.dev/docs/apps/launch/app-store-review/pass-app-review, fetched 2026-12-05]

## 3. Built for Shopify (BFS)

- Prerequisites: meet App Store requirements, good Partner standing, at least 50 net installs from active shops on paid plans, at least 5 reviews, and a minimum recent rating (threshold not stated). [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Admin performance, 75th percentile of page loads in the Shopify admin: LCP 2.5 s or less, CLS 0.1 or less, INP 200 ms or less, each needing at least 100 calls in the last 28 days. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Web Vitals are gathered only if the app uses the latest App Bridge. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Storefront: the app must not reduce the storefront Lighthouse performance score by more than ten points. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- How it's measured: mobile Lighthouse (PageSpeed Insights) score before and after install, weighted Home 17%, Product 40%, Collection 43%; impact = after minus before. [src: https://shopify.dev/docs/apps/build/performance/storefront, fetched 2026-12-05]
- Shopify recommends testing on a clean supported theme such as Horizon with no other apps, averaging several runs. [src: https://shopify.dev/docs/apps/build/performance/storefront, fetched 2026-12-05]
- Checkout (carrier rate apps): p95 500 ms or less, 0.1% failure rate, at least 1000 requests in 28 days. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Integration: embedded with App Bridge, primary workflows inside the admin, sign-up with Shopify credentials only, key metrics on the app home page. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Online store elements must use theme app extensions, and the app must not use the Asset API to create, modify or delete theme files (exceptions: page builders, theme backup, and SEO, content-locking or developer-tooling apps). [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Design: look like the admin (Polaris-style cards and buttons, no serif body font, no black background), meet WCAG 2.1 AA contrast, mobile-friendly, use s-app-nav, Contextual Save Bar, s-modal slots, red contextual errors, live previews. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Benefits: BFS badge on the app card, a BFS search filter, a search ranking boost, priority review for later apps, and plan-based targeting for App Store ads. [src: https://shopify.dev/docs/apps/launch/built-for-shopify, fetched 2026-12-05]
- Failing the same criterion three times in a row suspends the BFS application for three months; BFS status is reviewed annually with 60 days to fix. [src: https://shopify.dev/docs/apps/launch/built-for-shopify, fetched 2026-12-05]
- Other App Store ranking factors and their weights: NOT VERIFIED (Shopify only says usefulness is gauged on installs, reviews and average rating). [src: https://shopify.dev/docs/apps/launch/built-for-shopify, fetched 2026-12-05]
- BFS-specific changes during 2026: NOT VERIFIED (the BFS changelog filter page would not load in either fetch mode).

## 4. Billing

- Shopify App Pricing (formerly Managed Pricing) is the default for new public apps: plans are set in the Partner Dashboard and Shopify hosts the plan selection page, trials, proration, upgrades and downgrades. [src: https://shopify.dev/docs/apps/launch/billing, fetched 2026-12-05] [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]
- App Pricing supports fixed recurring (monthly or annual), usage-based, and combinations; no one-time purchases (those need Manual Pricing with the Billing API). [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]
- App Pricing limits: up to 8 public plans, prices in USD only, up to 5 usage meters per plan, usage billed monthly, usage caps not supported. [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]
- Once opted in to App Pricing, an app can't create new recurring charges with the Billing API. [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]
- After approval, confirm the subscription through the Partner API (`activeSubscription`), not the `charge_id` URL parameter. [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]
- Billing API recurring subscriptions: intervals `EVERY_30_DAYS` (default) or `ANNUAL` via `appSubscriptionCreate`. [src: https://shopify.dev/docs/apps/launch/billing/subscription-billing/create-time-based-subscriptions, fetched 2026-12-05]
- Approval flow: Shopify returns a `confirmationUrl`; the merchant approves or declines there; approval redirects to your `returnUrl`, decline returns to the admin with a notice. [src: https://shopify.dev/docs/apps/launch/billing/manual-pricing, fetched 2026-12-05]
- `appSubscriptionCreate` takes `trialDays` (trial starts on the day the merchant approves) and `test` (marks a test transaction). [src: https://shopify.dev/docs/api/admin-graphql/latest/mutations/appSubscriptionCreate, fetched 2026-12-05]
- Usage charges: `cappedAmount` is the most billed per 30-day cycle, recorded with `appUsageRecordCreate`; merchants can change the cap; webhook at 90% of cap. [src: https://shopify.dev/docs/apps/launch/billing/subscription-billing/create-usage-based-subscriptions, fetched 2026-12-05]
- Free trials: no usage charges during a trial; trial days tracked over 180 days across all plans to stop reinstall abuse; trials extendable per merchant by up to 60 days. [src: https://shopify.dev/docs/apps/launch/billing/offer-free-trials, fetched 2026-12-05]
- Dev store testing: on a dev store in the same Partner organisation every plan is free to select; a USD 0 private test plan exists; dev stores can't be moved to a billed plan. [src: https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing, fetched 2026-12-05]

## 5. Restricted behaviours relevant to a shop-quality app

### Storefront scripts

- Apps that modify a theme must use theme app extensions; neither you nor merchants may edit theme code. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- ScriptTag is marked deprecated in the REST reference; script tags work only with vintage themes, and App Store apps that integrate with a theme must use theme app extensions instead. [src: https://shopify.dev/docs/api/admin-rest/latest/resources/scripttag, fetched 2026-12-05] [src: https://shopify.dev/docs/api/admin-graphql/latest/mutations/scriptTagCreate, fetched 2026-12-05]
- App embed blocks can load scripts only on the pages that need them, which Shopify recommends to limit performance impact. [src: https://shopify.dev/docs/apps/build/performance/storefront, fetched 2026-12-05]
- From 8 December 2026, apps running code on the online store (theme app extension, script tags, app proxy, or `write_themes`) must declare `allowed_sources` under `network_access` in `shopify.app.toml`, or deploys and submissions are rejected; delisting follows on 1 January 2027. [src: https://shopify.dev/changelog/posts/network-access-declarations-are-now-required-for-apps-that-run-on-the-online-store, fetched 2026-12-05]

### Accessibility overlays

- The App Store requirements page has no rule naming accessibility overlays or accessibility apps (searched "accessib", "overlay"). [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]
- Any Shopify rule specific to accessibility-overlay apps elsewhere: NOT VERIFIED.
- General rules still bind such an app: factual claims only, no stats or guarantees in the listing. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05]

### Cookie consent

- The Customer Privacy API is a browser JavaScript API to check processing permissions or build a cookie consent banner; it applies consent decisions to Shopify surfaces such as pixels and checkout. [src: https://shopify.dev/docs/api/customer-privacy, fetched 2026-12-05]
- In regions the merchant configured to require consent, non-essential purposes are off by default until consent is given. [src: https://shopify.dev/docs/api/customer-privacy, fetched 2026-12-05]
- Shopify warns that collecting data without consent might not comply with applicable laws. [src: https://shopify.dev/docs/api/customer-privacy, fetched 2026-12-05]

### Speed "optimizer" apps

- No rule found banning speed apps as a category; the limits are the listing rules (no stats, no guarantees) and the BFS ten-point Lighthouse limit. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, fetched 2026-12-05] [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Shopify's listing guide gives "Boost Pagespeed in 1 click" as a Don't example, preferring benefit wording. [src: https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices, fetched 2026-12-05]
- Asset API edits to theme files are a BFS failure unless the app is a page builder, theme backup, or primarily SEO, content locking or developer tooling. [src: https://shopify.dev/docs/apps/launch/built-for-shopify/requirements, fetched 2026-12-05]
- Any explicit rule against lazy-loading hacks: NOT VERIFIED (none found on the fetched pages).

## 6. 2026 changes found on the shopify.dev changelog

- 10 Nov 2026: 10 installs on full-priced stores per existing app before listing another; escalating rejection cooldowns; identity verification for new apps; zero-install apps removed after six months. [src: https://shopify.dev/changelog/posts/shopify-app-store-submission-requirements-build-grow-then-expand, fetched 2026-12-05]
- 5 Nov 2026: IP allowlist required for all public apps; apps without one were delisted and blocked from new installs after 20 November 2026. [src: https://shopify.dev/changelog/posts/ip-allowlists-are-now-required-for-public-apps, fetched 2026-12-05]
- 27 Oct 2026: public apps still on non-expiring offline tokens are delisted on 1 January 2027 and get HTTP 403 from 1 April 2027; public apps created on or after 1 April 2026 already had to use expiring tokens. [src: https://shopify.dev/changelog/posts/migrate-to-expiring-offline-access-tokens-before-january-2027, fetched 2026-12-05]
- 28 Oct 2026: estimated local-currency prices (GBP included) shown on listings and charge approval pages; prices still set in USD. [src: https://shopify.dev/changelog/posts/estimated-local-currency-prices, fetched 2026-12-05]
- 19 Nov 2026: network access declarations required for online-store apps (rejections from 8 December 2026). [src: https://shopify.dev/changelog/posts/network-access-declarations-are-now-required-for-apps-that-run-on-the-online-store, fetched 2026-12-05]
- Any 2026 change to revenue share rates or the USD 19 fee: NOT VERIFIED as a change (the current pages show the rates above; no changelog entry about them was found).

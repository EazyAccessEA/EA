# 01 — ClickBank: rules, offers, platform stats

Research for EAZY ACCESS LTD (UK limited company, one person, no audience, no affiliate history) on promoting ClickBank offers through Meta ads.

**Access date for every source below: 30 Nov 2026**, unless a row says otherwise. No login was used. No account was created.

Labels used:
- **[CB-policy]**: ClickBank's own contract or policy page (primary source).
- **[CB-vendor-published]**: a number ClickBank publishes about itself (marketing pages, blog, marketplace).
- **[CB-marketplace]**: the ClickBank marketplace at `https://accounts.clickbank.com/marketplace.htm`. It turned out to be **public**: gravity, $/conversion, rebill, EPC, CVR and rank all show without logging in. Getting an affiliate link needs a login. These are ClickBank's own live figures, not a third-party mirror, read on 30 Nov 2026 between about 10:00 and 11:00 UTC. They move daily.
- **[3rd-party]**: anything not from ClickBank.
- **[estimate]**: my own arithmetic or classification.

Third-party mirrors tried: CBengine shows a "Nov 23, 2026" stats page with every category at 0 and puts its gravity tables behind login. CBSnooper needs signup. cbtrends was last updated April 2024. cbhive.com is a parked domain. None was usable, and none was needed once the first-party marketplace turned out to be public.

---

## 1. ClickBank's own rules

### 1.1 The contract stack
- **Client Contract**, last updated 1 July 2026 [CB-policy]: https://support.clickbank.com/en/articles/10535337-clickbank-client-contract. Idaho law governs it, with courts in Boise (s.18a). ClickBank may amend it by posting a notice on clickbank.com, and continuing to use the service counts as accepting the change (s.18g).
- The following are incorporated into the contract:
  - Accounting Policy, updated 10 Sep 2026: https://support.clickbank.com/en/articles/10535345-clickbank-accounting-policy
  - Return & Subscription Cancellation Policy, updated 26 Aug 2026: https://support.clickbank.com/en/articles/10535349-clickbank-s-return-and-subscription-cancellation-policy
  - Prohibited Seller and Affiliate Activities Guidelines, page dated 10 Apr 2025, effective 14 Apr 2020: https://support.clickbank.com/en/articles/10535347-clickbank-prohibited-seller-and-affiliate-activities-guidelines
  - Promotional Guidelines, dated 10 Apr 2025: https://support.clickbank.com/en/articles/10535354-promotional-guidelines
  - Advertising Guidelines, dated 5 Mar 2026: https://support.clickbank.com/en/articles/10535342-advertising-guidelines. **These cover display ads bought on clickbank.com by sellers, not affiliates' Meta ads**, but they show what ClickBank treats as a deceptive claim.
- Full index: https://support.clickbank.com/en/collections/17896614-clickbank-rules-regulations

### 1.2 Eligibility for a UK company
- No ClickBank page lists the countries that may open accounts. A ClickBank help page reported in search results says it "can't specify a list of accepted countries" and names the UK among its top five countries. That is a search summary of https://www.clickbank.com/?p=2438, and when fetched the URL now redirects to the home page, so **not verified first-hand**.
- The UK is on the **International Direct Deposit (XACH)** list, paying in GBP or EUR [CB-policy, Accounting Policy; also https://support.clickbank.com/en/articles/10535128]. That strongly suggests UK payees are supported.
- **Company accounts:** the contract lets "You" be a person or an entity. Every affiliate must give a working email and phone that returns a **non-automated reply by the end of the next business day** (contract s.2n). Affiliates must also supply the information ClickBank needs under the US INFORM Consumers Act (s.2p).
- **Customer Distribution Requirement** [CB-policy, Accounting Policy]: **no payout at all** until the account has 5 sales from unique customers, each more than 14 days old, paid with more than one payment method. This only has to be met once per account nickname.
- Telegram may not be used as a traffic source without approval from Compliance [CB-policy, Prohibited Activities s.5].
- Many offers carry a marketplace flag "Approval Required" from the seller (see section 2).

### 1.3 Payments, thresholds and fees [CB-policy, Accounting Policy]
| Item | Figure |
|---|---|
| Payment methods | Direct deposit (US ACH; international XACH, which includes the UK in GBP/EUR), wire, cheque |
| Frequency | Weekly or every two weeks. Pay periods end on Wednesdays at 00:00 Pacific; money is sent 2 days later |
| Payment threshold | You choose from $50 to $1,000,000. **Default $100.** Wires need at least $50 |
| Per-payment processing charge | **$5.00** per payment (raised from $2.50 on 24 Oct 2024) |
| Wire fee | **$45** per wire (raised from $35); only for countries without XACH |
| FX | XACH "may charge a nominal percentage above" ClickBank's negotiated rate (the % is not published) |
| Return allowance (reserve) | **Standard 10%** of each period's earnings is held and released after **12 weeks (~84 days)**. ClickBank can change it based on account history |
| Returned direct deposit or wire | $20 reprocessing fee |
| Reissued cheque | $20 |
| Dormant account | $1 per pay period after 90 days with no earnings; $5 after 180 days; $50 after 365 days. **ClickBank sends no notice** |
| Account closure | A closing balance under $10 is forfeited |
| ClickBank's cut of each sale | Wholesale price to seller is usually 92.5% of retail less $1.00, so ClickBank keeps **7.5% + $1**. On rebills under $40 the seller gets 90.1%. Through Klarna ClickBank keeps 9.8% + $1.30. The affiliate commission is a split of the wholesale amount |
| Currency | Everything is credited in USD |

The dormant-fee and threshold rules matter to a low-volume UK affiliate: small balances get eaten by $5 per payment and, if activity stops, by dormant fees.

### 1.4 Refunds, chargebacks and commission clawback [CB-policy]
- ClickBank may approve a return **within 60 days** of purchase at its discretion. Sellers may set refund windows anywhere from "no refunds" to 60 days, and in some cases longer. A seller can ask for a return on the customer's behalf **up to 365 days** after purchase (Return Policy).
- ClickBank may also reverse a sale "for any other reason ClickBank deems appropriate" (Return Policy).
- **Clawback:** "When a sale is returned the customer receives a 100% refund and payouts from that sale are debited back out of the corresponding seller and Affiliate accounts" (Accounting Policy). For revenue-share sales the affiliate is debited. For **CPA** deals only the seller is debited (Return Policy, "Returns and Commission").
- Return fees ($1.00 at $10 or more, $0.50 under $10) are charged to **sellers** on returned initial sales.
- Chargeback fees go to the **seller**: $22 below a 1.0% chargeback rate, $29 plus margin at 1.0–1.49%, $49 plus margin above 1.5%. If ClickBank wins a chargeback through representment, it may keep the money and owes the seller or affiliate nothing for the original sale.
- ClickBank says its chargeback rate has traditionally been **below 1%** [CB-vendor-published, Accounting Policy]. No refund-rate figure is published for affiliates.
- **Negative balance:** refunds and chargebacks can push an account negative. ClickBank may then take money from **any other account you control**, seize available funds, or invoice you (Accounting Policy).
- **Suspension:** ClickBank may suspend, terminate or **retain all funds, including future funds**, if it "suspects or has reason to believe" a breach. It may keep them as liquidated damages after its own review (contract s.4c–4e). It may also "adjust Commissions based on performance" without notice (s.4b).

### 1.5 Hoplinks, direct linking and paid traffic
- **HopLink** = a link through `hop.clickbank.net` that redirects to the seller's page. **Direct Tracking Link** = sends the visitor straight to the seller's landing page; it only works if the seller has installed ClickBank's attribution script, which sets a first-party cookie [CB-policy / support search results: https://support.clickbank.com/en/articles/10535205-enhanced-attribution-script, https://support.clickbank.com/en/articles/10535020-december-15-2023-affiliate-tools-released-for-direct-offer-tracking]. Many listings show "Direct Tracking Available" [CB-marketplace].
- **Sending paid ads straight to the hoplink is not prohibited** in any ClickBank policy I found. What *is* prohibited (Prohibited Activities s.1, 3, 4):
  - **bypassing seller pitch pages**
  - unauthorised iFrames
  - cookie stuffing
  - **bidding on third parties' trademarked terms** (including search terms)
  - using third-party trademarks or banners without permission
  - diverting ClickBank customers to another site
  - fake reviews or fake purchases
- The contract also bans misspelt third-party trademarks in domains or usernames, including social handles (s.2j), and copying another site's "look and feel" (s.2k). That rules out an advert-plus-lander that mimics a news site.
- ClickBank's own blog calls Facebook ads "the holy grail of paid ads" and warns that ad accounts get shut down and ads rejected [CB-vendor-published, https://www.clickbank.com/blog/clickbank-for-beginners/]. One vendor's listing advertises a "Direct Facebook lander for ADs" (SHEDPLANS) [CB-marketplace].
- **Cookie or attribution window: not found** on any page that is publicly reachable. Needs a login or support ticket. ClickBank's attribution system's decision is "final and not subject to petition or appeal" (Accounting Policy, "Determination of Affiliate").
- Meta's own rules on affiliate links, health and income claims are out of scope here; see `02-meta-muse.md`.

### 1.6 ClickBank's compliance requirements for affiliates' claims and disclosures [CB-policy]
- Contract s.2l: every promotion must be accurate, with clear and conspicuous disclosures, and must comply with **your own country's laws and with US federal law, including the FTC Endorsement Guides**. A UK affiliate therefore carries both UK (CAP/ASA, CMA) and US FTC duties.
- Contract s.2f–g: no promoting alcohol, tobacco, prescription drugs, sexually explicit material or violence, and no promoting to children under 13.
- Contract s.2e: products that ClickBank decides carry "higher regulatory scrutiny or risks" come with **additional terms** that ClickBank provides to you. Those are not public; **login required**.
- Contract s.2m: ClickBank may require changes to your promotions at any time.
- Promotional Guidelines:
  - Testimonials must reflect typical results, and a statement that results vary is not enough.
  - Actor portrayals need a clear disclaimer, and a text disclaimer alone is not adequate in video.
  - **Affiliates may not pose as neutral reviewers** comparing two products when they earn on one.
  - No "push-button" ease or income claims.
  - Recurring billing must be shown clearly next to the price.
  - Health claims must meet FDA/FTC standards; disease claims (diagnose, treat, cure, prevent) are not allowed, and stories must have a "healthy person" net impression.
- Advertising Guidelines (display ads on clickbank.com, shown as an indication of ClickBank's standards):
  - no unsubstantiated "#1" or "best" claims
  - no false scarcity or fake countdown timers
  - no fictional life stories or fake earnings stories
  - no "As Seen On" without proof
  - no blind offers
  - no unsubstantiated expert endorsements

  Many sales pages in section 2 use countdown timers, "#1" claims or strike-through "normal price" anchors. An affiliate repeating those claims in an ad would carry the risk.

### 1.7 Tax forms (UK company)
- ClickBank issues **1099s to US affiliates** earning over $600. Its help pages mention **W-9** and **W-8BEN** only, and only for someone using a US address who is resident abroad [CB-policy, https://support.clickbank.com/en/articles/10535130; Accounting Policy].
- **W-8BEN-E: not found on any public ClickBank page.** In general, a UK company completes W-8BEN-E rather than W-8BEN [3rd-party, general IRS practice; https://www.irs.gov/ forms for foreign beneficial owners]. Whether ClickBank collects it through an in-account tax interview: **login required**.
- VAT: ClickBank is the retailer of record and collects and remits VAT, including UK VAT, on digital sales. "The affiliate is not responsible for remitting the VAT" [CB-policy, https://support.clickbank.com/en/articles/10535140-what-taxes-does-clickbank-collect]. Whether commission income received by EAZY ACCESS LTD has UK VAT consequences is a separate question for the accountant (the company isn't VAT-registered).

---

## 2. Offers

### 2.1 How the top of the marketplace splits by niche
Source: [CB-marketplace] "All" sorted by Rank, 1,182 listings, ranks 1–120 read on 30 Nov 2026. The classification is mine [estimate]: I used ClickBank's category, and moved male-enhancement offers listed under Health into a "sexual-performance" note.

| Niche | Top 30 | Top 60 | Top 120 |
|---|---|---|---|
| Health & Fitness (almost all supplements) | 16 (53%) | ~27 (45%) | ~63 (52%) |
| Spirituality / manifestation / psychic / tarot / astrology | 8 (27%) | 21 (35%) | 34 (28%) |
| Dating / marriage & relationships | 0 | 1 | 4 (3%) |
| Lottery / betting | 0 | 0 | 2 (2%) |
| Everything else (survival, green energy, home & garden, e-business, languages, music, e-commerce, software) | 6 | ~11 | ~17 |

- Sexual-performance supplements sit inside Health: NOBOOST #24, SPARTAMAX #70, EJCOMMAND #75.
- Several Health listings are themselves manifestation-type pitches: The Brain Song, Neuro Energizer ("Manifestation VSL"), The Memory Wave.
- Alcohol: one wine-making ebook in Cooking (rank 987). The contract bans promoting alcohol anyway.
- Adult content is banned by the contract.
- In plain terms, **about a third of the top of the marketplace is in niches the owner would avoid, and about half is supplements**.

ClickBank's own ranking of its highest-grossing categories for 2025–26 (rolling 12 months; no share percentages given) [CB-vendor-published, https://www.clickbank.com/blog/best-affiliate-marketing-niches/, posted 24 Nov 2025]:
1. Dietary Supplements
2. Beauty
3. Men's Health
4. E-business & e-marketing
5. Spirituality, New Age & Alternative Beliefs
6. Diets & Weight Loss
7. Women's Health
8. Dental Health
9. Survival
10. Home & Garden

Category sizes [CB-marketplace]:
- E-business & E-marketing: 66 listings
- Self-Help: 178, of which most of the top 50 are survival, dating or "money manifestation"
- Home & Garden: 35
- Software & Services: 22, of which the top two are a lottery tool and a VIN report
- Cooking, Food & Wine: 15
- Education: 9
- Languages: 2

**Productive self-help (productivity, study, careers) is close to empty.** That is why niche C below is "learning & hobbies".

### 2.2 Candidate offers (20)
Columns:
- **Rank** = marketplace-wide rank.
- **Grav** = gravity.
- **Avg $/conv** = total average $ per conversion; **Init** = initial $/conversion; **Rebill** = future $/rebill.
- **CVR** and **EPC** = ClickBank's marketplace conversion rate and earnings per click.

All [CB-marketplace], read 30 Nov 2026, URL https://accounts.clickbank.com/marketplace.htm. "–" means the marketplace shows no rebill.

**Refund rate: not found for any offer.** The marketplace doesn't show it, and no public ClickBank or third-party source gave one. Sales pages were fetched on 30 Nov 2026 through each listing's "View Sales Page" link, `https://hop.clickbank.net/?affiliate=zzzzz&vendor=<NICK>`. The "Key sales-page claims" column paraphrases what was on the page.

#### Niche A — E-business / software (ClickBank rates the parent category low risk; several pitches still carry income claims)
| Offer (nickname) | Rank | Grav | Avg $/conv | Init | Rebill | CVR / EPC | Format | Key sales-page claims (30 Nov 2026) |
|---|---|---|---|---|---|---|---|---|
| InstaDoodle (INSTADOODL) | 91 | 22.9 | $41.65 | $41.65 | – | 5.57% / $1.69 | Digital (whiteboard-video software) | "Black Friday" $27 one-time, struck through from "$117"; "limited time"; "3000+ users"; "explainer videos increase conversion rates by up to 80%"; money-back guarantee (length not stated) |
| BlueFX AI Video Bundle (BLUEFX02) | 195 | 5.2 | $177.14 | $177.14 | – | 2.05% / $4.11 | Digital (AI video SaaS, lifetime) | "94.62% off"; $297, struck through from "$997"; birthday countdown timer; "$5,520-a-year worth" of tools, with per-tool "real-world value"; 30-day money-back |
| Speechelo (SPEECHELO) | 539 | 0.6 | $46.00 | $46.00 | – | 0.00% / $0.00 | Digital (text-to-speech software) | "100% human-sounding voiceover in 3 clicks"; $47, struck through from "$97" ("63% discount"); "no one believed it is synthetic"; videos without a good voiceover "will not convert" |
| SaleHoo (SALEHOO) | 329 | 1.7 | $24.50 | $24.50 | – | 0.58% / $0.08 | Digital (supplier directory, subscription) | "137,000+ entrepreneurs"; case-study headlines ("$12K to $600K in 18 months", "7-figure", "8 figures"); 60-day money-back; cancel any time. **Income-claim risk** |
| VIN Checkup (VINCHECKUP) | 104 | 10.0 | $11.21 | $11.21 | – | 5.08% / $0.56 | Digital (vehicle-history reports) | Page is a tools hub (title, accident, odometer, recall checks); "ClickBank is the trusted retailer"; satisfaction guaranteed. **US-centric** (VIN data) |
| Stealth Stream (STEALTHSTR) | 119 | 4.4 | $270.60 | $270.60 | – | 7.37% / $20.08 | Digital (AI affiliate-site system, demo-invite funnel) | ChatGPT "create free traffic affiliate websites that make $300–$500 per day"; "about 1 hour a week"; earnings disclaimer present. **High income-claim risk**; approval required |
| CB Profit Club (CBPROFCLUB) | 44 | 54.8 | $52.92 | $43.75 | $9.17 | 0.25% / $0.10 | Digital (MMO / affiliate coaching, with rebill) | Fetched page was mostly a risk disclaimer ("not a business opportunity / get rich quick scheme"). Listing title promises a vendor sharing "his ClickBank profits". **Make-money-online: high compliance and reputational risk** |

ClickBank's own "Top Offers" blog has also featured **Fast Wealth (fawea12)**, E-Business: June 2025, EPC $2.63, APV $81.69, CVR 3.25% [CB-vendor-published, https://www.clickbank.com/blog/clickbank-top-offers/]. Not checked in today's marketplace.

#### Niche B — Home & garden / DIY / pets
| Offer (nickname) | Rank | Grav | Avg $/conv | Init | Rebill | CVR / EPC | Format | Key sales-page claims (30 Nov 2026) |
|---|---|---|---|---|---|---|---|---|
| Ted's Woodworking (TEDSPLANS) | 21 | 72.7 | $58.33 | $58.33 | – | 0.32% / $0.19 | Digital (16,000 plans) | "World's largest collection of 16,000 plans"; "each one built and tested"; $67 "lifetime member deal"; "I reserve the right to end this anytime after in 2 days" (scarcity timer). Listing: "top seller in CB for more than a decade"; "crushes on FB" |
| My Shed Plans (SHEDPLANS) | 145 | 16.2 | $33.50 | $33.50 | – | 0.09% / $0.03 | Digital (12,000 shed plans) | "12,000 shed plans"; "so simple a kid could do it"; "the shed practically builds itself"; bonus "values" of $129/$79/$39.95; full money back, "no questions asked". Listing advertises a "Direct Facebook lander" |
| UltimateSmallShop (USMALLSHOP) | 241 | 8.9 | $28.99 | $28.99 | – | 0.50% / $0.14 | Digital (workshop setup guide) | "Save at least 70%" on tools; full workshop "for under $1,000"; "just as great as the $10,000+ ones the experts use"; names brands as "bad tools" (Delta, Ryobi, Harbor Freight) |
| Sewing Pattern Secrets (SEWINGPLAN) | 473 | 2.0 | $78.04 | $78.04 | – | 0.18% / $0.13 | Digital (155+ patterns) | "Special launch offer $67"; "155 sewing projects"; "even if you're a complete beginner"; "greatest online database of sewing patterns" |
| Self-Sufficient Backyard (SBACKYARD) | 284 | 5.3 | $33.26 | $33.26 | – | 0.38% / $0.10 | Digital book (page says "Last books available"; physical copy not confirmed) | "40 years living off-grid"; food self-sufficiency on "1,020 sq ft per person"; "70% discount"; "last books available, act fast" (scarcity); 60-day money-back; "16,489+ happy customers" |
| Aquaponics 4 You (AQUAPONICS) | 511 | 3.3 | $39.68 | $39.68 | – | 0.00% / $0.00 | Digital, with a DVD option (physical) | Sale price $37; "60 Day Iron-Clad Money-Back Guarantee"; listing claims "7.39% conversions" while the marketplace shows 0.00% CVR |
| Brain Training for Dogs (BRAINYDOGS) | 174 | 16.2 | $41.91 | $41.91 | – | 0.20% / $0.09 | Digital (video course) | "One of America's top professional dog trainers"; force-free methods; "proven"; $67, struck through from "$127"; testimonial "lowered barking by at least 50%" |
| Solve Dog Reactivity — Doggy Dan (DOGGYD4N) | 407 | 2.3 | $35.12 | $35.12 | – | 0.16% / $0.06 | Digital (free autowebinar into a paid course); CPA available; approval required | "Over 100,000 success stories"; "change within hours, full turnaround within 7 days"; "space is limited" on an automated webinar (scarcity risk) |
| Cat Spray Stop (STOPSPRAY) | 747 | 1.1 | $24.17 | $24.17 | – | 0.11% / $0.02 | Digital (video/ebook) | Little text captured. Testimonial-style comments; "60-days guarantee". Listing: "converts up to 8%"; "90% commission available" |
| Declutter Fast (INORDER) | 711 | 1.4 | $10.66 | $10.66 | – | 0.00% / $0.00 | Digital (ebook) | Testimonials only were captured. Listing: "first ebook on decluttering — and still the best"; "always 75% commission" |

Pet supplements also exist in this category but are flagged as health-type risk: Wild Belly Dog Probiotic (TRUECANINE), rank 360, grav 3.0, $99.64, approval required; UltraK9 Pro, rank 417, $167.88 [CB-marketplace].

#### Niche C — Learning & hobbies (languages, music, cooking)
| Offer (nickname) | Rank | Grav | Avg $/conv | Init | Rebill | CVR / EPC | Format | Key sales-page claims (30 Nov 2026) |
|---|---|---|---|---|---|---|---|---|
| Rocket Languages (ROCKETLANG) | 47 | 12.1 | $100.12 | $96.64 | $3.48 | 3.65% / $3.55 | Digital (language courses, lifetime access); approval required | "2,000,000+" learners; 5,799 reviews, 78.0% top rating; lifetime access; pronunciation and speaking tools. Price was not captured in the static fetch |
| Pianoforall (PIANO4ALL) | 52 | 35.4 | $34.12 | $29.91 | $4.21 | 1.32% / $0.25 | Digital (piano course) | $49 one-time, struck through from "$79"; 90-day money-back; "500,000+ students in 100+ countries"; "35,000+ five-star reviews"; "online since 2006" |
| Complete Plant-Based Recipe Cookbook (PLANTBC) | 415 | 3.8 | $9.97 | $9.97 | – | 1.95% / $0.27 | Digital (ebook) | "200+ recipes", "30 minutes or less"; $14, or $19 bundle; bonuses with struck-through "values" ($19/$17/$12) |

Other learning listings seen, with weak stats [CB-marketplace]:
- Singorama (SINGORAMA): rank 616, grav 0.8, $38.32
- Metabolic Cooking (FITCOOKING): rank 926, grav 0.4, $5.91
- Mike Geary 4-offer bundle (MIKEGEARY1): rank 344, grav 3.4, $16.67

Rocket Languages' track record in ClickBank's monthly Top Offers [CB-vendor-published, https://www.clickbank.com/blog/clickbank-top-offers/]:
| Month | EPC | APV | CVR |
|---|---|---|---|
| Oct 2025 | $5.31 | $92.67 | 6.80% |
| Jan 2026 | $4.65 | $95.19 | 5.97% |
| Mar 2026 / Apr 2026 | $5.33 | $97.01 | 6.74% |

#### Health (reference only — **high compliance risk**: FDA/FTC claims, Meta health-ad policy, UK CAP Code)
| Offer (nickname) | Rank | Grav | Avg $/conv | CVR / EPC | Notes |
|---|---|---|---|---|---|
| FemiCore | 4 | 86.5 | $186.91 | 0.35% / $0.64 | Approval required |
| ProDentim | 8 | 73.5 | $174.36 | 0.82% / $1.44 | |
| Joint Genesis | 11 | 64.0 | $171.27 | 0.19% / $0.35 | |

All three: physical supplements, no rebill shown [CB-marketplace]. Sales pages were not fetched (outside the preferred niches). Supplements typically pay $120–$200+ per sale but convert at well under 1% [CB-marketplace; CB-vendor-published niches blog].

### 2.3 What the numbers say [estimate]
- **In the preferred niches, EPCs are low.** Outside Rocket Languages ($3.55), InstaDoodle ($1.69), BlueFX ($4.11, grav 5.2) and Stealth Stream ($20.08 on a small base, grav 4.4, income-claim funnel), most Home & Garden and learning offers show **EPC $0.00–$0.27**. Paid Meta clicks would have to cost less than that to break even before rebills.
  - Meta CPC is not covered here; see `04-practitioners-costs.md`.
- Only **one** home & garden offer has gravity above 20 (Ted's Woodworking, 72.7), so competition there is concentrated on one product.
- Most offers in A, B and C are **one-time** sales with no rebill.
- ClickBank's definition of gravity differs between sources:
  - The blog says a 12-week weighted count of affiliates earning [https://www.clickbank.com/blog/clickbank-for-beginners/].
  - A support page found in search says 90 days, weighted to recent activity [support search result]. Not reconciled.

---

## 3. ClickBank's published platform stats [CB-vendor-published]
| Claim | Figure | Source |
|---|---|---|
| Commissions paid, lifetime | "$7.5B" over "27+ years" | https://www.clickbank.com/ |
| Same, older copy | "$7.3 billion" over "more than 25 years" | https://www.clickbank.com/affiliates/ (the two pages are inconsistent) |
| Affiliates | "Over 100,000 affiliates worldwide" | https://www.clickbank.com/ and /affiliates/ |
| Countries | "190 Countries" | https://www.clickbank.com/ |
| Marketplace listings | 1,182 results under "All" | [CB-marketplace], 30 Nov 2026 |
| Chargeback rate | "traditionally … less than 1%" | Accounting Policy |
| Typical EPC, platform-wide | **Not found.** Only per-offer EPCs are published | — |
| Top-5 offers, Nov 2026 (EPC / APV / CVR) | Water Freedom System $0.97 / $52.62 / 2.14%; VIN Checkup $0.56 / $11.42 / 5.75%; Last Battery $1.93 / $85.47 / 2.51%; The Genius Switch $2.74 / $50.69 / 6.50%; FemiCore $0.80 / $207.33 / 0.40% | https://www.clickbank.com/blog/clickbank-top-offers/ (posted 6 Nov 2026) |
| Average RevShare payout | "$65.34" year to date | Niches blog, **2021 data** (stale) |
| Top categories 2025–26 | Ranked list in 2.1 (no shares given) | Niches blog, 24 Nov 2025 |

---

## 4. Summary (10 lines)
1. A UK company can most likely join: the UK gets GBP/EUR direct deposit. But ClickBank publishes no list of eligible countries, and pays nothing until 5 qualifying sales from unique customers, each more than 14 days old.
2. Costs are $5 per payment, a $100 default threshold ($50 minimum), a 10% reserve held for 84 days, and dormant fees from $1 up to $50 per period with no notice. Everything is paid in USD.
3. Refunds within 60 days (sellers can request them for up to 365 days) are clawed back from affiliate commission. On CPA deals only the seller is debited. A negative balance can be recovered from any other account you control.
4. ClickBank can suspend an account and keep all funds, including future earnings, on suspicion of a breach, under Idaho law and courts.
5. Linking paid ads straight to a hoplink is not banned. Bypassing the pitch page, iFrames, cookie stuffing, bidding on trademarks and copying another site's look and feel are banned. Cookie length: not found.
6. Affiliates must comply with UK law and the US FTC rules, and may not pose as neutral reviewers. ClickBank's extra terms for "higher-risk" products are not public.
7. Tax: ClickBank's public pages only mention W-9 and W-8BEN. Whether a UK Ltd must file a W-8BEN-E there is not confirmed.
8. The marketplace is public. Of the top 120 offers, about 52% are health/supplements and about 28% are spirituality/manifestation, plus a few dating and lottery offers. Productive self-help is almost absent.
9. Clean-niche candidates: Rocket Languages (EPC $3.55, rebill $3.48, approval required), InstaDoodle ($1.69), Pianoforall, Ted's Woodworking (grav 72.7 but EPC $0.19), and the pet-training courses. Most Home & Garden EPCs are $0.00–$0.27.
10. Many sales pages use countdown scarcity, struck-through "values" and "#1" claims that ClickBank's own guidelines call deceptive. Repeating them in Meta ads would be the affiliate's own risk. No offer's refund rate is public.

## 5. Open questions that need a ClickBank login (or a support ticket)
- Does the signup flow accept a UK limited company as payee? Which identity and company documents does it ask for?
- Which tax form does the in-account tax interview ask for (W-8BEN-E expected), and is any US withholding applied to a UK entity's commissions?
- What is the hoplink or Direct Tracking cookie / attribution window, and is it first-click or last-click?
- What are the "additional terms" for higher-risk products (contract s.2e), and which categories do they cover?
- What refund rate and "net" EPC after refunds does the in-account analytics show for each candidate offer?
- What approval criteria do sellers use (Rocket Languages, Stealth Stream, Doggy Dan), and do any ban Meta traffic or direct linking?
- What are the exact XACH FX margin and payment-day timings for GBP?
- Which CPA deals are available (affiliate not debited on refunds) for the candidate offers?
- Does each seller provide affiliate compliance guidance or pre-approved ad copy for Meta (some tools pages say so: tedswoodworking.com/aff, rocketlanguages affiliate page)?

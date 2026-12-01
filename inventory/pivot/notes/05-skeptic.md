# 05 — Skeptic: where the ClickBank + Meta + Muse case is wrong, too generous, or fails

Written 30 Nov 2026 from notes 01–04, the model results in the brief, and the repo's own records. No new browsing. Severity: Critical / High / Medium / Low. "[verify]" means I believe it but haven't confirmed it from a primary source.

## 0. Verdict
The model's own numbers already say "no" for every clean offer once a bridge page is used. On top of that it is generous in four places (EPC proxy, VAT, link clicks vs hops, approval). And it leaves out the biggest risk, which is in the repo, not the notes: **this business lost its Instagram account for good yesterday (29 Nov 2026)**, and its only other Meta asset, the Facebook Page, hangs on one profile that a 29 Nov handover already flagged.

## 1. Where the model is too generous

**(a) Marketplace EPC as a proxy for cold Meta traffic: biased upward. High.**
- EPC is a **mean across all affiliates and all traffic**. Affiliate earnings are concentrated, so the mean sits well above the median affiliate. A first-time buyer lands near the median, not the mean.
- The best traffic behind that mean is warm: email lists, SEO "review" pages, YouTube, retargeting, buyers who already intend to purchase. Cold Meta prospecting is the weakest intent there is.
- ClickBank's own figure for a **new** affiliate is "probably around .5%" hop-to-sale (04 §3, vendor, 2020). On Rocket ($100.12/sale), 0.5% gives an EPC of about $0.50, against the marketplace's $3.55. That makes the ratio about **0.2, not 1.76**.
- Something does pull the other way: hops include junk, bot and incentivised clicks, which drag the mean down. I'd still expect the upward bias to win for a novice, because of how concentrated the earnings are and because ClickBank's own new-affiliate number is about 7× lower.
- One-day snapshot. Rocket's EPC was $4.65–5.33 in ClickBank's Top Offers posts (Jan–Apr 2026) and is $3.55 today. BlueFX's $4.11 rests on gravity 5.2, only a handful of affiliates, so its "2.04" is noise.

**(b) A Meta link click isn't a ClickBank hop. Medium.** Meta bills per link click. Some clickers bounce before the page loads, so hops < link clicks, and every CPC in the model is effectively higher. The gap isn't measured. Measure Meta "landing page views" against ClickBank hops on day 1.

**(c) VAT is missing. High [verify on the first Meta invoice].** As far as I know, Meta adds 20% UK VAT for a UK advertiser that gives no VAT number. EAZY ACCESS LTD isn't VAT-registered, so it can't reclaim it. Effective CPC becomes $2.17 (general) or $3.50 (health):
- Rocket direct: 1.76 → **1.47**
- BlueFX direct: 2.04 → **1.70**
- Bridge break-even is unchanged ($1.28 / $1.48), so both fail by a wider margin.

**(d) Rocket and Stealth Stream are "Approval required". High.** A brand-new affiliate with no traffic history, no site in the niche and a web-studio identity may simply be refused (01 §2.2). If Rocket says no, the best clean candidate left is BlueFX, whose EPC is noise (a). Everything after that is below 1.0 even on the generous numbers.

**(e) The sale happens off our site, so Meta can't optimise for buyers. High [verify in a ClickBank account].** The purchase happens on the vendor's domain. Unless ClickBank or the seller lets an affiliate fire the Meta pixel or Conversions API on the thank-you page, the campaign can only optimise for clicks or bridge-page events. Meta then finds clickers, not buyers. The Sales-objective CPM ($31) also assumes a purchase signal we may not have.

**(f) Cash and fees. Medium.**
- $5 per payment, a $100 default threshold, a 10% reserve held 84 days, and an FX margin that isn't published.
- Dormant fees run with no notice.
- Refund clawback for 60 days, and sellers can ask for a return up to 365 days later.
- A negative balance can be recovered from "any other account you control" (01 §1.3–1.4).
- The model nets 10% for refunds, but there is no source for any refund rate. ClickBank's one case study shows 8.7% for a digital product (vendor, a single case).

**Where the model may be too harsh (to be fair):**
- UK Sales CPM is about $14 against the US $31 (04 §2). For Rocket or Pianoforall to UK buyers, CPC would be about $0.82, or $0.98 with VAT. But UK targeting brings the full ASA, CMA and DMCC exposure, and the EPC for UK buyers is unknown.
- The bridge model assumes the bridge doesn't raise hop conversion. A good pre-sell usually filters out non-buyers, so the 40% × same-CVR maths is pessimistic. Even so, Rocket would need hop CVR to rise from 3.65% to about 6% just to break even through a bridge.

## 2. Can £150 tell us anything? On profitability, no. On operations, a little.
- £150 including VAT leaves about $158 of media. At $1.81 that's about **87 link clicks**. At the marketplace CVR that is about 3 expected sales, and at the new-affiliate 0.5% about 0.4.
- Poisson 95% bounds:
  - **0 sales** caps CVR at about 4.2%. That doesn't even rule out the marketplace's 3.65%.
  - **4 sales** puts CVR between about 1.3% and 11.8%, which runs from losing most of the spend to very profitable. Rocket's break-even CVR (direct, with VAT) is about 2.4%.
- Confirming CVR above break-even when the true rate is 3.65% needs about 30+ sales, roughly **900 hops and about $1,900–2,000 of media**, and that only gives about a coin-flip chance (power around 50%). That fits the practitioners' "$1,000 to find out" (04 §1).
- Meta's learning phase needs about 50 optimisation events a week. £150 never leaves it, so the numbers we'd read are unstable by Meta's own design.
- **Cash back from £150: almost certainly $0.** Nothing is paid until 5 sales from distinct customers, each more than 14 days old, using more than one payment method (01 §1.2). Refunds take 60 days to settle.
- What £150 *can* measure: whether ads and the bridge get approved, real CPM, CTR and CPC, link-click-to-hop loss, bridge click-through, and **whether the account survives**. Price it as a £150 compliance-and-ops probe, not an offer test.
- The probe carries the same uncapped ban risk as a full campaign (§3).

## 3. Account-ban and liability tail. Critical.
- **This entity already has a disabled Meta asset.** @eazyaccessuk was "disabled for good on 29 Nov 2026" after the appeal was refused (`inventory/social/calendar-2026-12.md`). Meta may restrict assets "owned by the same person or entity as an account that has been disabled", and restriction looks at assets "connected to other abusive assets" (02 §1.2, §1.8).
- **The Facebook Page has one owner, a profile named "Abigail Archer".** The 29 Nov handover (`context/handover-2026-11-29-2034.md` item 6) flags that this may not be a real person's everyday profile.
- If an affiliate ad account starts from this person or business now, the prior odds of a restriction are well above a clean newcomer's.
- If the profile goes, the **Facebook Page goes too**. It is half of the December calendar (180 rows), and the studio's last Meta channel.
- Making new accounts to get round a ban is itself a violation. After six months disabled, an account can't come back (02 §1.8). This cost has no ceiling: it means never advertising on Meta again, for the studio or for clients.
- The pattern in the Ad Library is health ads that run 1–16 days and then stop, plus one UK ad removed within 18 hours (04 §4). That isn't a market a cold, flagged account should test.
- **Legal liability.** The affiliate is an advertiser and a "trader" in its own right (03 §2–3):
  - CMA fines run up to 10% of turnover or **£300,000, whichever is greater**, so a small turnover doesn't shrink the floor.
  - Most Schedule 20 breaches are crimes (s.237). [verify] whether DMCCA offences extend to directors for consent, connivance or neglect, as UK consumer statutes usually do.
  - ASA rulings are published under the advertiser's name.
- **Brand contamination is forced, not optional.** s.230 and CAP 3.4 require the bridge page to name EAZY ACCESS LTD and its address. A Shopify lead who searches the company finds the same entity pushing ClickBank offers whose sales pages use fake scarcity and inflated "values" (01 §2.2). That cuts against the studio's whole pitch, which is fixed prices, honest promises, and "never imply clients we don't have". A separate company doesn't fix the Meta side, because Meta links by person.
- ClickBank adds its own tail: it can keep all funds, including future earnings, "on suspicion" under Idaho law. Affiliates must also give a non-automated reply within one business day (s.2n), which is hard to keep up as one person with a salaried job.

## 4. Muse is US/Canada-only for ads. The creative angle is mostly empty. High.
- **Muse for Small Business** (the ad-account features) is US and Canada only. The Muse agent is also live in Japan, Singapore and Australia, but **not in the UK**, with no date (02 §2.1).
- Muse Image in Advantage+ has **no Meta confirmation for any country**. Gen-AI ad features "may not" reach health and finance verticals (02 §2.2). The only UK routes are consumer Meta AI (not confirmed to run on Muse in the UK) and the Model API (UK eligibility and API terms unverified).
- Getting at it through a US entity, VPN or proxy would be misrepresentation and an evasion signal on an account that is already flagged. Don't.
- Even if it worked, it's no edge. Every competitor gets the same tool, at $0.01 an image. The bottleneck is offer economics (§1), not making images.
- Gen-AI output triggers the "AI info" label through Meta's own tools or C2PA. The effect on CTR is unknown.
- The AI creative this niche uses (AI customers, results, doctors, before/after) is exactly what CAP 3.44/3.47, Schedule 20 para 13 and the Meta AI Terms ban (02 §2.3, 03 §4).

## 5. Opportunity cost vs the studio. High.
- The studio is mid-test. 49 sends are logged in `inventory/shopify/leads/outreach/send-log.csv`, with 1 reply so far (a partner) and follow-ups due 8–9 Dec. `inventory/clients-plan.md` sets the pass mark for **27 Jan** and diagnoses the studio's failure mode: "the market isn't the bottleneck. Sending is."
- Switching now repeats that pattern: a new idea starts before the old test has given a result.
- One £450 Shopify fix (7.5 h) equals about 5 Rocket sales with no ad spend and no clawback. A £800–2,500 build equals 9–28 Rocket sales.
- The affiliate route also costs the owner's scarce hours: a compliant bridge page, a compliance file, CAP Copy Advice, the ClickBank tax interview, and US-hours support replies.
- The six live products are a better use of paid traffic if any is to be bought. We'd own the funnel, the purchase pixel and the customer, and the refund and claims risk would be ours to control.

## 6. Shariah-sensitive questions for the owner to rule on (I'm not ruling)
1. **The products.** About 28% of the top of the marketplace is spirituality, manifestation, psychic and astrology, and there are lottery and dating offers. Music courses (Pianoforall, Singorama) touch the question of instruments. Supplements and male-enhancement offers may have non-halal ingredients (gelatin capsules).
2. **Deception (ghish/tadlis) and helping in it.** Many vendor pages use fake countdowns, struck-through "values" and "#1" claims. Is sending buyers to those pages taking part in the deception, even if our own ad is clean?
3. **The commission contract** (samsara/ju'alah): is a variable revenue share that can be clawed back for 60–365 days, with a reserve and confiscation "on suspicion" (liquidated damages), acceptable?
4. **Paying for ads.** If the ad spend goes on an interest-bearing credit card, is that acceptable? And is promoting offers sold through Klarna or other financing that may carry interest acceptable?
5. **Currency exchange (sarf).** Commissions are earned in USD and paid out in GBP through XACH at a delayed, undisclosed rate.
6. **Images.** AI-generated people (taswir), the depiction of women and modesty in creative, and background music in video ads.
7. **Hidden subscriptions.** Promoting rebill offers whose disclosure may be weak.
8. **The venture as a whole.** Is ad-spend arbitrage, where most tests lose (§2), ordinary trade risk, or does it come too close to speculation? This is a question to rule on; I'm not asserting either answer.

## 7. What would change my mind
- **In-account ClickBank data:** hop CVR, refund rate and EPC for the candidate offer split by traffic source (Meta), or the seller's affiliate manager confirming a Meta-traffic EPC above about 2.2× CPC including VAT.
- **The seller approves us and offers a way to fire the Meta pixel or CAPI on the purchase**, pre-approved Meta creative, and ideally a CPA deal (no clawback to the affiliate).
- **A cold-start 2025–26 P&L** from a Meta ClickBank affiliate in a clean niche, with spend, payouts and refunds, from someone who isn't selling a course.
- **A clean Meta identity:** the Facebook Page held by a real, verified everyday profile with a second admin, and Meta confirming the Instagram disablement doesn't taint linked assets. Without that, no Meta spend for any purpose is safe.
- **Meta confirming Muse Image or Muse SB features for UK advertisers.** This would only remove §4. It doesn't fix §1–3.
- **The studio test failing on its own terms by 27 Jan** (fewer than 3 replies per 25 sends after an offer change). That would lower the opportunity cost in §5.
- **The owner's rulings on §6.**

## 8. If it goes ahead anyway: non-negotiables
- No spend at all until the Facebook Page ownership is fixed.
- A separate business portfolio, and never a second account after a ban.
- Clean niches only: no health, money-making or spirituality offers.
- A labelled bridge page with the company's details, the total price and the recurring terms.
- No AI people, results or reviews.
- Cookie consent before the pixel fires.
- A compliance file kept for every campaign.
- A hard cap on spend, with the kill rule written down before launch.

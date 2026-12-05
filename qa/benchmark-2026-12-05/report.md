# eazyaccess.org against the best sites in its class

5 December 2026. Measured live. Raw data is in this folder: `lh/` (Lighthouse JSON), `probe*.jsonl` (axe, primary-action position, tap targets), `sq/` (squirrelscan), `crux.md`, `shots/`, and `blind/` (the pack the judges scored).

## Verdict

Under this rubric, eazyaccess.org is the strongest site in the set as a sales page: **79 out of 100**, ahead of Stuff & Nonsense (77) and well ahead of the award studios (Snellenberg 63, Sennep 62, Obys 28). It leads on clarity, path to contact, accessibility and technical health. Its one real gap is **proof**, where it scored 2 out of 5 and the top sites score 5. Craft and distinctiveness are mid-pack (3 and 4, against a best of 4 and 5).

The rubric weights conversion (clarity 20, proof 15, path to contact 15). On a pure design-award reading, Sennep and Stuff & Nonsense are ahead.

## Comparison set

| Site | Why it's in the set | Reputation |
|---|---|---|
| Dennis Snellenberg | Solo designer-developer | Awwwards, many SOTD |
| Aristide Benoist | Solo developer, top award tier | Awwwards, 38 SOTD, 5 SOTM |
| Obys | Small award studio | Awwwards SOTD 2019 to Nov 2026 |
| Sennep | London studio | Awwwards, 6 SOTD |
| StudioSmall | Small studio, Shopify for design-led brands | Shopify Partner, Select |
| E-commerce Studio | Small UK Shopify agency | Shopify Partner, Plus |
| Hippie Chick Design | One-person Shopify designer, closest to our offer | Shopify Partner, Plus |
| Ethercycle | Shopify-only studio, runs a podcast | Shopify Partner, Plus |
| Stuff & Nonsense | UK one-person studio (Andy Clarke) | Author, speaker |
| Charle | London Shopify agency (replaced Superrb, which blocked headless browsers) | Shopify Partner, Premier |

## Instruments, same for every site

- **Lighthouse 12:** mobile at 375×812 and desktop, 3 runs each, median reported. For our site, all 24 pages.
- **axe-core 4.10:** WCAG 2.0/2.1/2.2 A and AA rules.
- **Probe:** primary-action position in screens and targets under 24×24 px, at 375×812 and 1440×900.
- **squirrelscan 0.0.191:** offline, up to 25 pages per site.
- **CrUX:** field data via PageSpeed Insights.
- **Judges:** three, scoring blind on screenshots labelled S01–S11 (our site was S06). Artisan scored craft and distinctiveness, Advocate clarity, path to contact and accessibility, Herald proof, path to contact and clarity. Where two judges scored the same criterion, the scores are averaged.
- **Speed:** scored from the numbers, not by a judge. Home mobile Performance ≥95 scores 5, 90–94 scores 4, 80–89 scores 3, 70–79 scores 2, under 70 scores 1. A site that fails CrUX loses 1 point.

## Scores

| Site | Clarity (20) | Proof (15) | Path to contact (15) | Speed (10) | A11y (10) | Craft (10) | Distinct. (10) | **Total /100** |
|---|---|---|---|---|---|---|---|---|
| **eazyaccess.org** | **5** | 2 | **4.5** | 4 | **5** | 3 | 4 | **79** |
| Stuff & Nonsense | 3 | **5** | 3.5 | 4 | 3 | **4** | **5** | 77 |
| Ethercycle | 4 | 3 | 4 | 2 | 3 | 3 | 4 | 68 |
| Charle | 3 | **5** | 3.5 | 3 | 1 | 3 | 3 | 64 |
| Dennis Snellenberg | 2 | 3 | 4 | 2 | 4 | **4** | 4 | 63 |
| Sennep | 2.5 | 4 | 2 | 2 | 3 | **4** | **5** | 62 |
| Hippie Chick Design | 4 | 3 | 4 | 3 | 2 | 2 | 2 | 61 |
| E-commerce Studio | 3.5 | 3 | 3 | 3 | 3 | 3 | 2 | 60 |
| StudioSmall | 1 | 4 | 2 | 3 | 2 | **4** | 3 | 51 |
| Aristide Benoist | 2 | 1 | 2 | 4 | 3 | 3 | 3 | 48 |
| Obys | 1 | 1 | 1.5 | 1 | 2 | 2 | 2 | 28 |
| **Best in set** | 5 | 5 | 4.5 | 4 | 5 | 4 | 5 | |

Page depth (weight 10) is left out of every total, so each total is out of the other 90 points, rescaled to 100. The crawl couldn't reliably separate the benchmarks' item pages from their image URLs. Our site would score 5: six service pages and five work pages, each with its own URL and 380 to 500 words.

**Caveats on the judging**
- Obys and StudioSmall showed a loader or intro at the 3-second capture, so they were judged on what a visitor sees at 3 seconds.
- One judge recognised our wordmark despite the blinding, and says it scored us on the same evidence.
- Craft 3 for our site included two findings I rejected: blank space under the notes, and empty work cards. Both were capture artefacts. After scrolling, both load properly (`shots/ea_index-m-notes-scrolled.png`, `ea_index-m-work-scrolled.png`). I didn't re-score this myself.

## Key numbers

| | Our site | Best benchmark | Pass mark |
|---|---|---|---|
| Lighthouse mobile Performance, home | 94 | 100 (Benoist, a near-empty WebGL shell), 91 (Stuff & Nonsense) | ≥95 |
| Lighthouse mobile Performance, all 24 pages | 88 to 100, median 99 | n/a | ≥95 |
| Lighthouse A11y / BP / SEO, all pages | 100 / 100 / 100 except how-we-work mobile A11y 96 | 100 / 100 / 100 (Benoist desktop) | 100 |
| axe violations | 0 on every page, after reveal animations finish | 0 (Benoist, Obys home); others 1 to 135 nodes | 0 |
| Targets under 24×24 | 1 (shop-audit, inline "privacy notice" link, 111×21, probably exempt as inline) | 0 (Snellenberg) | 0 |
| Primary action, home mobile | 0.34 screens | 0 (sticky, several) | ≤1.2 |
| squirrelscan overall | 86 (B) | 74 (E-commerce Studio) | n/a |
| CrUX field data | none yet (too few visits) | Stuff & Nonsense passes (LCP 1.3 s, INP 96 ms, CLS 0); Snellenberg, Benoist and Obys fail | LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 |

### Where our site fails the pass marks now

| Page | Measure | Result | Cause found |
|---|---|---|---|
| Home, mobile | Performance | 94 (LCP 2.45 s) | Corrected on 5 Dec, the same evening: there is no hero animation, and FCP = LCP. Every page's three runs swing between about 1.8 s and 2.5 s (home: 2.54, 2.45, 1.86), so 94 against 95 is run-to-run noise. The steady cost is about 350 ms of render-blocking `styles.css` (86 KB, 22 KB gzipped) on every page. |
| Colour checker, mobile | Performance | 88 (LCP 3.80 s) | The LCP element (an `<i>`) has a 1.28 s load delay, and FCP is 2.4 s. |
| Colour checker, mobile | Primary action | 2.8 screens | No sticky bar on this page. |
| How we work, desktop | CLS | 0.122 | The orange IvyPresto `<em>` accent word changes size when its font arrives. |
| How we work, mobile | Lighthouse A11y | 96 | Orange `#ec9577` on `#5e5e5f` is 2.81:1 before the reveal animation runs. Once revealed it passes, but the start state is what Lighthouse sees. |

## Changes, ranked by gap closed per hour

Changes marked **Paper first** alter how a page looks and must be designed in Paper before any code.

1. **Put a name and a face on the site. Paper first. About 2 hours.** The core promise is "one person, from first message to launch", but the site never says who that person is. Every one-person benchmark leads with the person: Dennis Snellenberg's portrait, "Why Andy" on Stuff & Nonsense, "Lisa" on Hippie Chick. Herald scored our proof 2 and named this as the first gap. This is your call, since it means showing yourself. **Measure:** proof score, and five-second-test question 2 (below).
2. **Add proof a buyer can check, using only what is true. About 2 to 4 hours.** Today's proof is our own products and anonymous audit numbers. The top sites (Stuff & Nonsense, Charle) use named people quoting them, named results and directory listings. What we could honestly add:
   - a link to any directory listing we actually hold (for example Shopify Partners or Sortlist), if a profile exists;
   - a short "how we measured" page for the 18 audits: method, date, what was counted, no shop names;
   - a named result or quote, once a client gives permission.
   Invent nothing. Company number and address stay on the legal pages only, under your existing ruling. **Measure:** proof score goes from 2 to at least 3.
3. **Make the two audit numbers agree on the page. 15 minutes.** The home page says "one of 12 real shops we checked" and the Shop Fix page says "6 of the 18 shops we've audited". Both are true (18 audits, 12 with a measured Add to basket position, 6 over two screens, worst 4.2), but a careful reader sees 12 in one place and 18 in another. Copy after the humanizer:
   - Home, before: "screens to scroll before you can buy, on one of 12 real shops we checked". After: "screens to scroll before you can buy, on the worst of 12 shops we measured".
   - Shop Fix, before: "In 6 of the 18 shops we've audited, Add to basket sat more than two screens down on a phone." After: "We've audited 18 shops and measured Add to basket on 12. On 6 of those it sat more than two screens down on a phone."
4. **One label for the main action. 30 minutes.** The same action is labelled "Get my free audit", "Let's talk", "Start a project" and "Tell us what you need" (Artisan's finding, confirmed in the screenshots). Use "Get my free audit" wherever the next step is the audit, and keep "Send message" on the contact form itself.
5. **Let the h1 paint at once on mobile. About 1 to 2 hours.** Start the headline rise from a visible frame (or have the animation move an already-painted line) so it doesn't hold back LCP. Add a fallback font with metric overrides so the Adobe swap doesn't re-paint it. Target: home mobile ≥95, h1 render delay under 1 s. **Paper first only if the visible sequence changes.**
6. **Stop the accent word shifting on How we work. About 1 hour.** Reserve the IvyPresto `<em>` box with a size-adjusted fallback `@font-face`. Target: CLS ≤0.1 on desktop. The same fix covers every page that uses the accent.
7. **Fix the colour checker. About 1 hour.** Find what the 1.28 s load delay on its LCP `<i>` is waiting for, and add the sticky "Get my free audit" bar every other page has. Target: Performance ≥95, primary action at 0 screens.
8. **Contact form: no pre-selected need. Paper first. 30 minutes.** "A new website" is `checked` by default, which skews the enquiry data and doesn't match a site that now leads with shops. Leave all chips unselected, or put "A shop" first. Moving the "Back next working day" status line next to Send would answer the question Advocate and Herald both raised (when will I hear back?) without the withdrawn two-day promise.
9. **Clear the squirrelscan warnings. About 1 hour.**
   - Titles under 30 characters on cookies, guides, how-we-work, sitemap, terms, contact and work.
   - 5 empty headings on /work/farmcompanion.
   - `sameAs` differs between the 4 legal pages and the rest.
   - Lazy-loading on above-the-fold images on home and /work/.
   - GPTBot gets a 403: confirm that's deliberate.
   - Rejected: the "autocomplete should be street-address" fail on the shop field. It's a URL field, and `autocomplete="url"` is correct.
10. **Reveal start state on How we work. 30 minutes.** Make the pre-reveal colours pass 4.5:1 as well, so the page passes before anyone scrolls. Target: Lighthouse A11y 100.
11. **Work pages are 9 to 10 screens long on mobile. Paper first. Larger job.** The Flintmere page leaves about 40% of its first screen as empty yellow before the one-line summary. Lower priority: the action is sticky and clarity already scores well.

## Not settled by this audit

- **Traffic and the route to Contact.** Cloudflare Web Analytics wasn't read: the query needs a token, and reading wrangler's login token was refused. It's the only data that can say whether the real limit is design, traffic or the route to Contact. Most likely, since CrUX has no data for the site, it is traffic.
- **The ranking is unconfirmed until real people test it** (plan below).

## Five-second test plan (not run)

- **Who:** at least 5 UK small-shop owners (Shopify, WooCommerce, Wix or Squarespace) who haven't seen the site.
- **How:** show the home page at 375×812 for 5 seconds on a phone, take it away, then ask:
  1. "What does this business do, and who is it for?"
  2. "What would you tap next?"
- **Pass:** at least 4 of 5 say, in their own words, that it finds and fixes problems on online shops, and name the free audit (or contacting) as the next step.
- **Fail:** 3 or fewer. Then the clarity score of 5 was wrong, whatever the judges said.
- **Repeat** the test after changes 1 to 4 to show whether they worked.

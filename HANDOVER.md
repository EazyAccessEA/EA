# Handover — 2026-11-28 12:08 (search and AI visibility, service pages, WhatsApp number)

> Branch: `claude/whatsapp-number` (merged into `main` via EazyAccessEA/EA#33) · all this session's site work is merged (EA#32, EA#33) and live · ⚠️ uncommitted files belong to other sessions (`.gitignore`, `inventory/*`, `qa/copy-check/`, `qa/seo/baseline-2026-11-18.md`, `qa/seo/queries.json`): leave them alone

## Mission
Make eazyaccess.org findable by Bing, Google and AI engines (ChatGPT and others), then act on what the evidence showed: entity schema, crawler access, new service pages.

## What landed (live version c5c7b5f3; `main` matches it)
- ✅ Schema: `alternateName` everywhere, plus the Companies House record in `sameAs` on legal pages. `build.mjs`; 391b4a8
- ✅ IndexNow: key file `public/0d9c2155f53e7d3a7adb00ef09b89808.txt`. Every URL submitted and accepted (200).
- ✅ Shopify in the desktop pill, the phone menu and the footer. d25a8e4
- ✅ New page `/services/cloudflare-workers`, with a "Why we build on Workers" section: speed (71–103 ms measured 27 Nov), Cloudflare's own costs, moving off, outgrowing it, care plans. New page `/services/web-tools`. How we work links all three services. e830594, 7c3182a
- ✅ Wording: deeper.tools is "a free skill for AI coding tools" everywhere. PagePerfect is described only as a journal. 16b3526, dea8a17
- ✅ The phone number opens WhatsApp (wa.me), not the dialler. `public/main.js`; 91f005a
- ✅ Notes: `qa/seo/ai-citations-2026-11-27.md`, `qa/seo/chatgpt-2026-11-27.md`, `inventory/directories/profiles.md`
- ✅ Cloudflare: the owner turned Bot Preference Sync (managed robots.txt) OFF. Live robots.txt is now `Allow: /` plus the sitemap.
- ✅ Previews camphill, greenfields, heritage and pas: robots.txt now allows crawling, `noindex` header kept. Redstone got the `X-Robots-Tag` header. In `~/Projects/auto-spares-proposals` (not a git repo); redeployed.
- ✅ Farm Companion About page names eazy/access as the maker. PR farm-companion/farm-companion#247 (branch `about-credit-eazy-access`, worktree `~/Projects/farm-companion-about`). **NOT merged.**
- ✅ Paper: boards "Service — Sites on Cloudflare Workers" and "Service — Web tools" in "Eazy Access — brand and site".

## Verified
- Live Lighthouse (mobile): SEO, Accessibility and Best practices 100 on every page.
- Schema.org validator: 0 errors on the 16 original pages.
- `npm test`: 45/45.
- At 375×812: tap targets at least 24×24 (facts-list links raised to 31 px).
- ChatGPT re-run 27 Nov: brand 2/2 Named (query 2 was No on 18 Nov); product queries unchanged; category 0/10.

## NOT verified
- ⏳ axe never ran: its CLI couldn't start a browser.
- ⏳ Bing indexing of the new pages. The owner requests indexing in Bing Webmaster Tools → URL Inspection.
- ⏳ GPTBot and ClaudeBot "unsuccessful" counts dropping. Check AI Crawl Control → Security around 4 Dec.
- ⏳ Farm Companion's full Vercel build hasn't been run for #247.

## Open threads
- ❓ Google Search Console isn't set up. It needs a DNS TXT record, which needs the owner's approval.
- ❓ Directory listings (Clutch, DesignRush, GoodFirms, Sortlist, Shopify Partner Directory): the owner creates the accounts and pastes from `profiles.md`.
- ❌ Bing results fetched by Scrapling or an in-page fetch are junk. Use real browser navigation only.
- ⚠️ The privacy hook blocks some Bash commands that touch `build.mjs` or `main.js`. Use Read and Edit instead; `npm test` and `npx wrangler deploy` both work.

## Decisions
- **No price published** on the site (owner, 27 Nov).
- **Never mark up or resell Cloudflare:** the provider bills the client directly. Income is the build plus care plans, which are offered to every client.
- **Workers by default; own servers only for heavy work.** Rejected: hosting clients on studio servers, which breaks the ownership promise.

## You are here → next step
When the owner approves, merge farm-companion/farm-companion#247, then re-run ChatGPT query 4 ("Who made Farm Companion, the UK farm shop map?").

## Previous handover

### Handover — 2026-11-26 11:53 (Greenfields agreement, DocuSeal set-up, reply promise)

> Checkout branch: `claude/smooth-transitions` (merged into `main` as c7972f2 via EazyAccessEA/EA#24 on 26 Nov) · this session's work is all merged: PRs EazyAccessEA/EA#20, #21, #22, #23, #24 (+ the reply-promise fix via #19) · ⚠️ uncommitted files belong to other sessions

## Deploy state
- **Live = `main` at 11d66ce** (version `de2680a8`, 26 Nov ~12:35). It includes #24 (page crossfade, hero-grid fix, preview URLs), #26 (metric-matched fallback fonts, so How we work no longer shifts as Adobe Fonts load) and #25 (a "Back to top" link first in the footer's bottom row on every page, to `#top` on `<body>`).
- Checked live: Lighthouse mobile how-we-work 99–100 / CLS 0–0.001 (was 0.227), home 99–100 / CLS 0, accessibility 100, target-size passing. At 375×812 the "Back to top" link is 104×44, the Let's talk bar is 351×58 at 740 px, and nothing is under 24×24. In real Chrome the link smooth-scrolls to the top in about 0.7 s. The in-app test pane slows smooth scrolling, so it looks delayed there.
- Back-to-top design: Paper › v5 — pages › "Back to top v3 — in the footer, phone 375". The owner rejected two in-bar versions ("Back to top v2 — A/B") and the first draft.
- Uncommitted, not this session's: `.gitignore`, `CLAUDE.md` (humanizer and withdrawn-promise notes), plus untracked `.claude/`, `inventory/…`, `qa/…`. Leave them alone.

## Mission
Get Greenfields Primary's agreement right and out for signature without building a client portal, then finish setting up DocuSeal (sign.eazyaccess.org) as the signing tool.

## What landed
- ✅ Agreement source `auto-spares-proposals/research/greenfields-primary/preview-scope/SCOPE.md` (another session then changed it to £6,831 at 45% off, in four payments). The 26 Nov PDF went out through DocuSeal at 09:42 UTC: `send/AGREEMENT-SENT.md`. `send/onboarding.md` and `plan.md` rulings are up to date. Not in git.
- ✅ The withdrawn two-working-day promise is removed from the site and the auto-reply (`7526004`, via #19). Live.
- ✅ Privacy notice covers online signing, Resend signing emails and the EU backups (#20, #21, #23). Live.
- ✅ DocuSeal emails use the house layout: `ops/docuseal/mailer.html.erb`, mounted read-only on the server (#22). README in `ops/docuseal/`.
- ✅ Uptime monitor checks sign.eazyaccess.org (`uptime/src/index.js`, #23, Worker `1d26b90d`).
- ✅ On the server, outside git: DocuSeal SMTP → Resend (587); user and account name "eazy/access"; wording for the signing request, signed copy (sent automatically with PDF and audit log) and completed emails; `/srv/hermes/backup.sh` backs up DocuSeal (original at `backup.sh.bak-2026-11-26`).

## Verified
- The PDF in DocuSeal is byte-identical to `send/agreement/Greenfields website agreement.pdf` (649,972 B, same MD5).
- Resend: a real SMTP login worked, and test emails reached info@ with DKIM, SPF and DMARC passing (eu-west-1). The branded layout and a clean plain-text part were checked in the received email.
- Backup: the database copy passes `integrity_check`. Restores from both Hetzner (hel1) and R2 (EU) match the server: same database checksum, 48 of 48 attachments.
- Live site: no "working days" on any of 15 pages. Privacy lines present. `npm test` 45 of 45. Lighthouse /privacy 95 / 100.
- `main` = what's live (checked after each merge).

## NOT verified
- ⏳ The real signing-request and signed-copy emails haven't been sent yet. Only [Test] previews with dummy links went. First real proof: when Greenfields signs, check info@ for "Signed: Greenfields website agreement", and ask the school whether they got their signed copy.
- ⏳ Tonight's 03:17 backup with the new DocuSeal block. Check: `ssh hetzner 'grep "docuseal db copy" /var/log/hermes-restic.log | tail -1'` should show "integrity ok", and the 09:00 check should say "backup ok".

## Owed by Abu Aaliyah
- Accept Hetzner's data processing agreement in the Hetzner account (it covers the server and the Object Storage holding signed agreements).
- Look at the three [Test] emails in info@ and say if any wording should change.
- When Greenfields signs: invoice payment 1 of 4 (£1,707.75), per `send/onboarding.md`.

## Open threads
- ❓ Greenfields opened the DocuSeal link but hasn't signed (checked 11:53). No reply email yet.
- ⚠️ The agreement's VAT wording is "Nothing is added to it". Ruling: leave it as sent; every invoice and future agreement says "We aren't registered for VAT, so no VAT is added" (CLAUDE.md).
- ⚠️ Before any DocuSeal upgrade, diff its `app/views/layouts/mailer.html.erb` against 3.4.0 (`ops/docuseal/README.md`).
- ❌ `VACUUM INTO` from Rails can't open the target file in this container. Use SQLite's online backup API (already in place).

## Decisions
- **No client portal**: every item the school owes has a route by email, a session, the questionnaire or the school's Drive. DocuSeal covers signing. Rejected: a portal, which would mean another login and another store of children's data.
- **Layout override, not Personalization alone**: DocuSeal's email bodies allow only p/b/i/u/a, and the logo is Pro. Rejected: wording-only branding. The DocuSeal attribution line is kept, and the source is published in this public repo (AGPL).
- **Leave the sent agreement unchanged for VAT**, because the school had already opened it. Rejected: re-issuing in DocuSeal.

## You are here → next step
Wait for Greenfields to sign. When "Signed: Greenfields website agreement" reaches info@, invoice payment 1 (£1,707.75).

## Previous handover

### Handover — 2026-11-21 11:55 (hero, LCP and Business Profile session)

> Branch: `claude/v4-studio-site` · even with origin · PR EazyAccessEA/EA#7 **merged** into main · ⚠️ uncommitted files belong to other sessions

## Mission
Make the home hero more cinematic, with the phone wordmark fully above the Let's talk bar. Then fix a Lighthouse LCP outlier, add the Google Business Profile cover, and ship the branch to main.

## ⚠️ Uncommitted work (not this session's, leave it alone)
- Modified: `.gitignore` (`private/`) and `CLAUDE.md` (humanizer replaces slopmonster).
- Untracked: `.claude/`, `inventory/gbp/`, `inventory/voice/`, `inventory/whatsapp/ad/`, `qa/copy-check/`, `qa/seo/`, `inventory/hero/glass-fold-ember.png`.

## What landed
- ✅ **Hero v6.2/v6.3 (commits 249a806 to 1f617af):** slash-led cut, slash grid with one pulse, header wordmark hidden while the big one is on screen, phone wordmark seated 22px above the Let's talk bar, and legal pages given the following bar.
- ✅ **Fonts (b7b8d5e):** Adobe Fonts through the CSS embed, inserted by script, so a page fetches 3–6 faces instead of all 42. `use.typekit.net` is out of `script-src`.
- ✅ **Cleanup (55a7881):** removed the unused `public/hero/paths*.svg`.
- ✅ **Merge of main (d37ef87):** kept the v4 `CLAUDE.md` and `README.md` over main's obsolete Next.js ones. The merge was done in a scratch worktree.
- ✅ **PR #7:** opened, then merged into main.
- ✅ **Cloudflare:** deleted the old Pages project `ea` (ea-0pe.pages.dev, no custom domain), with the owner's OK.
- ✅ **Business Profile:** the owner uploaded the cover (`inventory/gbp/cover-1024x576.png`).

## Verified
- **Live (version 6804dee6):** 8 Lighthouse mobile runs gave performance 98–100, accessibility 100, LCP 0.95–1.40 s and CLS ≤0.0022.
- **Phone fit:** 22px of clearance at 375×812, 390×844, 414×896 and 375×635.
- **axe:** clean at 375 and 1440 px.
- **Tests:** 39/39 passing.
- **Business Profile:** the cover shows "PENDING" in Photos and videos.

## NOT verified
- ⏳ **Cover goes public:** wait until Google finishes verification (up to 5 days), then search "Eazy Access Ltd" and check the cover.
- ⏳ **Unused files deploy:** the paths*.svg removal isn't deployed yet, which is harmless. It goes out with the next `npx wrangler deploy`, once no other session has uncommitted edits under `pages/` or `public/`.

## Decisions
- **CSS embed over the JS kit:** the JS kit downloads every face in the project. Rejected: self-hosting (banned) and trimming the kit (needs the owner's Adobe account).
- **Cover choice:** the 1024×576 version, not 1200×675, because the 1200×675 version's small paragraph would be unreadable as a cover.

## You are here → next step
Nothing is owed from this session. Next time, check the Business Profile cover once Google's verification finishes.

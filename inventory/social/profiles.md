# Social profiles (draft, 20 Nov 2026)

Handle everywhere: **eazyaccessuk**. Plain `eazyaccess` is taken on Instagram, Facebook and TikTok (checked 20 Nov 2026 by loading public profile URLs).
The owner creates every account. Nobody else enters passwords.

Images for every profile:
- Avatar: `inventory/whatsapp/profile-photo-1024.png` (the orange slash; it survives a circle crop).
- Cover/banner: `inventory/whatsapp/cover-1024x576.png`. LinkedIn wants 1128x191, so it needs its own crop.

Platforms: LinkedIn (founder profile first, company page reposts), Facebook Page, Instagram, WhatsApp Status, and Google Business Profile weekly. X and Bluesky were dropped on 20 Nov 2026 (owner's decision, after Ofcom Online Nation 2025 showed X's UK visitors down 13% on the year). Threads (@eazyaccessuk, created by the owner 20 Nov 2026 from the Instagram account) gets the same notes, posted by hand: see `threads.md`.

Links all go to the contact page, tagged per platform. All seven returned 200 on 20 Nov 2026:
`https://eazyaccess.org/contact?utm_source=<platform>&utm_medium=social&utm_campaign=profile`
The site runs no analytics, so nothing reads these tags yet. Until it does, link clicks come from each platform's own insights.

Every line below maps to a promise the owner confirmed on 16 Nov 2026 (CLAUDE.md): one person, the client owns everything, a fixed price per stage, a launch date agreed first, a reply within two working days.

## Instagram (bio, 150 characters max)

Name: eazy/access

> Websites, shops and tools for UK small businesses.
> One person, from first message to launch.
> A design note every day.

(Changed from "every working day" on 22 Nov 2026, owner's decision. Not yet changed on Instagram itself.)

Category: Web designer (shown on profile). Business account.

Set up on 20 Nov 2026: photo, bio, name, category and business account are done. Contact details were skipped. Still to do on the phone app (links can't be edited on desktop): add the website link above.

## Facebook Page

Name: eazy/access. Username: eazyaccessuk. Category: Web Designer.

Intro (255 max):
> Websites, online shops and tools for UK small businesses. One person, from first message to launch. We agree a fixed price for each stage and a launch date before anything starts.

Set up on 20 Nov 2026, owned by the Abigail Archer profile: https://www.facebook.com/profile.php?id=61596628206529
- Facebook forced the name to "Eazy/access" (its rules won't take a lowercase first letter).
- Done: category, intro, website link, orange slash photo, cover v2 (`inventory/social/facebook-cover-1640x624.png`, from the Paper board "Facebook cover v2 — 1640×624": "Websites people actually use." on the dark ground). Meta marketing emails are off.
- Linked on 20 Nov 2026: Instagram @eazyaccessuk (messages share the Page inbox) and WhatsApp 07349 897644.
- Not done: the eazyaccessuk username, phone/email/address (not approved).

### Access and security (1 Dec 2026)

Instagram @eazyaccessuk was disabled on 29 Nov 2026 under Meta's account-integrity rules (emails of 26 and 29 Nov). The Abigail Archer profile was made for the business, so it doesn't meet Facebook's everyday-name rule (Terms 3.1). Threat model: `facebook-threat-model.md`.

Business portfolio "Eazy Access" (ID 1998946494105971) owns the Page and the WhatsApp account. Changes made on 1 Dec, in this order:
1. The owner's own profile, Kevin Morris, got two-factor login (text message plus an authenticator app), with recovery codes saved offline.
2. Kevin Morris was invited with full access to the portfolio, the Page and the WhatsApp account, and accepted.
3. The "Eazy Access" portfolio user was removed. It was the disabled Instagram login. Kevin couldn't remove it because Meta blocks newly added admins from removing people, so the Abigail Archer login did it.
4. Security Centre now requires two-factor login for everyone.

Still to do:
- Add a second real person with full access, on their own profile, and have them edit the Page from their own device (the recovery drill).
- Remove Abigail Archer from the portfolio once Kevin Morris can manage people.
- Decide what happens to the Abigail Archer profile and the other Pages it runs (Eazy Access, Call and Consequence, Deeper.tools).
- Don't open a replacement Instagram account, and don't buy Meta Verified, until only real people are in charge.

## LinkedIn

Company page, URL `linkedin.com/company/eazyaccessuk`. Created by the owner on 20 Nov 2026 (company ID 147011103), after LinkedIn first refused this session with its 7-day page creation limit. Description (the About text below) and location (London, GB, no street address, primary) added 20 Nov 2026. Approved settings: name eazy/access, industry Design Services, 0–1 employees, Privately held, website `https://eazyaccess.org/contact?utm_source=linkedin&utm_medium=social&utm_campaign=profile`, orange slash logo, the tagline below. The owner's own headline stays as it is (owner's decision). It is in `SOCIAL` in `build.mjs` (footer and sameAs). Tagline (120 max):
> Websites, shops and tools for UK small businesses, built by the person you talk to.

About:
> eazy/access is a one-person web studio in the UK. It designs and builds websites, online shops and tools for small businesses. One person, from your first message to launch. Before work starts we agree a fixed price for each stage and a launch date, and nothing extra is charged unless you agree it in writing. You own the domain, hosting and logins from day one.
>
> Every day we post one note: a line or a true story from someone who built things before us, and what it means for a site.

(Changed from "Every working day" on 22 Nov 2026. Not yet changed on LinkedIn itself.)

Founder profile: the headline needs the owner's own words. Suggested:
> I design and build websites, shops and tools for UK small businesses at eazy/access.

## Threads (only if cross-posting from Instagram)

Uses the Instagram bio as is.

## WhatsApp

Already set up: see `inventory/whatsapp/profile.md`. Status takes that day's 9:16 file every day, weekends included (owner, 22 Nov 2026), posted by hand from the phone.

## Google Business Profile

Already set up (`inventory/gbp/`). Social profiles added 20 Nov 2026 (Edit profile > Contact): LinkedIn `https://www.linkedin.com/company/eazyaccessuk/`, Facebook `https://www.facebook.com/profile.php?id=61596628206529`, Instagram `https://www.instagram.com/eazyaccessuk/`. Google marked them pending review. WhatsApp was already linked under Chat (`https://wa.me/447349897644`). Service area changed from United States + United Kingdom to United Kingdom only, 20 Nov 2026 (pending Google's review). One post a week: the week's best note, 4:3 at 1200x900. Template (from 20 Nov 2026): the Paper board "Google Business 4:3 v2 — crop-safe (weekly)" on the Social page. It has the quote centred in a 600px block at Degular Display 64px, with one orange IvyPresto italic accent word. The wordmark is at the top and NOTE / NN at the bottom, over a faint grid at the slash angle (22.1°), with one orange line through the wordmark's slash. Google crops post images, so the quote and attribution stay inside x 300-900. They survive square and 2:3 centre crops; at 2:1 only the wordmark and the note label drop. The first board (quote left, dark figure panel right) lost the quote in Google's post thumbnail, so don't go back to it. Google's post form won't take a file upload from Claude, so the owner drags the image in.

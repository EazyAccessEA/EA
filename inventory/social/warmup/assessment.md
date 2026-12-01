# Social accounts: where they stand (29 Nov 2026)

The accounts went live on 20 Nov 2026, nine days ago. Every post and comment is made by the owner, by hand. Agents draft, and nothing else.

## Live checks, 29 Nov 2026

| URL | Result | Meaning |
|---|---|---|
| eazyaccess.org, /contact | 200 | Live |
| instagram.com/eazyaccessuk | 200 | Live |
| facebook.com/profile.php?id=61596628206529 | 200 | Live |
| threads.com/@eazyaccessuk | 200 | Live |
| linkedin.com/company/eazyaccessuk | 403 | LinkedIn blocks plain requests. Not checked |
| youtube.com/@eazyaccessuk | 404 | No channel at this handle |
| x.com/eazyaccessuk | 404 | No account (X dropped on 20 Nov) |
| tiktok.com/@eazyaccessuk | 200 | Not proof: TikTok returns 200 for any handle. No account is recorded in profiles.md |

The site footer links Facebook, Instagram, LinkedIn and Threads. The site runs no analytics, so the `utm_` tags on the profile links aren't measuring anything yet.

## Gaps between profiles.md and the platforms

1. **The December calendar targets the wrong platforms.** `calendar-2026-12.csv` has 450 rows, 90 each for Instagram, TikTok, YouTube Shorts, LinkedIn and X. 270 of those rows (60%) go to X, YouTube and TikTok, which have no account. Facebook, Threads, WhatsApp Status and Google Business Profile, which do exist, aren't in it.
2. **"Every working day" is still live.** It was changed to "every day" on 22 Nov, but the old wording is still in the Instagram bio, the LinkedIn About text, `posts/note-01` to `note-06/caption.md`, and 6 places in `threads.md`, including the note 05 post already live on Threads.
3. **Instagram website link** isn't added yet. It can only be added from the phone app.
4. **Facebook username** `eazyaccessuk` isn't set.
5. **The founder's LinkedIn headline** is still waiting for the owner's own words.
6. **The Facebook Page has one owner, the profile named "Abigail Archer".** Meta's rule is that a profile uses "the name they go by in everyday life", and Meta may disable Pages "owned by the same person or entity as an account that has been disabled". If that profile isn't a real person's own everyday profile, the Page is at risk. With only one admin, the Page also depends on one login. This is flagged only; nothing was changed.

WhatsApp is set up in the WhatsApp Business app (`inventory/whatsapp/profile.md`), so WhatsApp's consumer-terms ban on non-personal use doesn't apply.

## Do these platforms reach UK small-business owners?

The evidence here can't answer that yet. Three things are missing, and only the owner can get them:
- each platform's own insights since 20 Nov (reach, non-follower reach, profile visits, follows);
- Instagram's Account Status screen (Settings, then Account Status);
- where every enquiry so far came from (form, WhatsApp, Google, a referral, a social platform).

Until those are in, the warm-up treats all six live platforms the same and lets the baseline log in `baseline-log.csv` decide. If a platform's non-follower reach and stranger conversations both stay at zero after 30 days, it gets cut.

## Platform rules that shape the warm-up (read 29 Nov 2026)

| Platform | Rule, in the platform's own words | Source |
|---|---|---|
| LinkedIn | Bans automated create, comment, like or share, and anything that "otherwise drive[s] inauthentic engagement" | [User Agreement 8.2](https://www.linkedin.com/legal/user-agreement) |
| LinkedIn | For AI-generated content: "Please review and edit such content before sharing" | User Agreement 3.6 |
| LinkedIn | Bans "gratuitously repetitive messages or similar content", and agreeing ahead of time to like or re-share | [Professional Community Policies](https://www.linkedin.com/legal/professional-community-policies) |
| Meta | Spam includes posting "at very high frequencies", or less often "when other indicators of spam (e.g. posting repetitive content)" are present | [Spam policy](https://transparency.meta.com/policies/community-standards/spam/) |
| Meta | Realistic AI video or audio may need the "AI content" label, and "There may be penalties for content shared without a label". The shorts use a neural TTS voice, so they get the label | [Meta AI help](https://www.meta.com/en-gb/help/artificial-intelligence/1783222608822690/) |
| Instagram | Account Status shows removed content and features you can't use | [Instagram help](https://help.instagram.com/539126347315373) |
| Google Business Profile | Removes "posting the same content multiple times", off-topic commentary, and links unrelated to the business | [Contribution policy](https://support.google.com/contributionpolicy/answer/7400114) |

None of these pages forbids a person posting an AI-drafted text by hand once they have read and edited it. None gives a number for how often a person may post. LinkedIn's spam help page, Instagram's "we limit how often" page and Meta's page on what happens to a Page when its owner goes were unreadable or behind cookie walls, so they are unverified.

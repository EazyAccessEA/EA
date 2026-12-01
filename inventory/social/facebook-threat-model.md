# Facebook Page loss: threat model (1 Dec 2026)

What we're protecting: the Page "Eazy/access", owned by business portfolio "Eazy Access" (id 1998946494105971).
State observed on 1 Dec: the only Facebook login is info@eazyaccess.org, its single profile is "Abigail Archer" (logo as photo), 2FA required for no one, no passkeys, and portfolio admins are "Abigail Archer" plus a user called "Eazy Access". Instagram @eazyaccessuk (same email) was permanently disabled on 29 Nov.
Unknowns that change the fix: whose profile "Abigail Archer" is, and who "Eazy Access" is. **Settle both before touching anything.**

Sources were fetched 1 Dec 2026 with Scrapling. [F] = read in full. [L] = Meta's own link, but the page sat behind a cookie wall or did not render, so it wasn't read and isn't quoted.

| # | Threat | How it happens here | Likelihood | Fix (Meta source) |
|---|---|---|---|---|
| 1 | Profile disabled for name/identity breach | Terms 3.1 says you must "provide for your account the same name that you use in everyday life", "provide accurate information" and "only create one account (your own)". "Abigail Archer" with a logo photo, logged in by the studio email, reads as a made-up or shared identity. If it is Abu Aaliyah's own profile, the name breaks the rule. If it belongs to someone else, the studio logging in breaks "not share your password, give access ... to others". | High | Make the one profile match one real person. If it's the owner's: rename it to his everyday name and use a personal photo. Don't open a second profile. If it's someone else's: they keep it and log in themselves, and the owner adds his own single real-name profile. Terms: https://www.facebook.com/terms [F]. Account integrity policy: https://transparency.meta.com/policies/community-standards/account-integrity/ [L] |
| 2 | Identity check can't be passed | A disabled or flagged account usually has to "confirm your identity" (Business Help). For portfolio ownership claims, Meta says "identification must match the name of the individual signing the documents". No real ID says "Abigail Archer", so an appeal on that profile would almost certainly fail. | High (if #1 or #3 fires) | Fix #1 before any review. Keep ID ready in the name on the profile. https://www.facebook.com/business/help/422289316306981 [F], https://www.facebook.com/business/help/474856681929983 [F] |
| 3 | Instagram ban spills over | The disabled IG account and this Facebook profile share info@eazyaccess.org and probably the same devices. The ban cited account integrity and authenticity. Terms 3.1: "you cannot use Facebook if ... we've previously disabled your account" for Terms or Community Standards breaches. Meta links accounts by email and device, so a review of the Facebook profile can follow. (That last point is our inference. No fetched page says it outright.) | Medium-High | Appeal the IG decision only through Meta's in-app or help route. Don't open a replacement IG account with the same email, phone or device, because it would look like evasion. Fix #1 first so Facebook passes if it gets looked at. Terms [F]. IG disabled-account help: https://help.instagram.com/366993040048856 [L] |
| 4 | Page lost because the only real admin goes | The Page has 0 people assigned directly and lives only in the portfolio. The portfolio's full-access people are both questionable (#1, #5). If "Abigail Archer" is disabled, that leaves a business-named user who may share the same fate. | High (follows from #1, #3) | Add a second real-name person with full access. Meta: "It's recommended (but not required) that two active people have full control." Last resort is an ownership claim: ID plus a certificate of incorporation plus a signed attestation, and the ID must match the signer. https://www.facebook.com/business/help/608572510632070 [F], https://www.facebook.com/business/help/474856681929983 [F] |
| 5 | Business-named portfolio user | A user called "Eazy Access" has full access and was last active 20 Nov. A profile named after a business breaks the everyday-name rule (#1). If it's a second profile of the owner, it also breaks the one-account rule, and Meta can action both profiles together. If it's an unknown person, an outsider holds full control. | Medium-High | Find out who it is from the email shown in People. Remove it from the portfolio only after two real-name admins have logged in and confirmed they have full access. Meta's guide: remove inactive users and "limit full control to only those who need it". https://www.facebook.com/business/help/608572510632070 [F], https://www.facebook.com/business/help/353397428740939 [F] |
| 6 | Hacked login | 2FA is off for everyone and nobody has a passkey. The login is a studio inbox address that's printed on the website, so phishing and password-reset attacks can target it. Meta: "People who haven't set up passkeys or two-factor authentication pose a security risk." | Medium | Turn on 2FA with an authenticator app, save recovery codes offline, then add a passkey. In Security Centre, require 2FA for everyone in the portfolio (Meta says it's already required for portfolios 90+ days old). https://www.facebook.com/business/help/216940652189296 [F], https://www.facebook.com/business/help/910360017835904 [F], https://www.facebook.com/help/148233965247823 [L] |
| 7 | Public-domain or wrong-person access | Not observed today. Security Centre flags users on public email domains. | Low | Keep admin emails on eazyaccess.org or the person's own real address. https://www.facebook.com/business/help/608572510632070 [F] |
| 8 | Self-inflicted lockout while fixing things | Changing the name, email, password and admins in one session from a new device looks like a takeover. That can trigger checkpoints, or second-admin approval can block the next step. | Medium | Do one change per day from the usual device and network, following the order below. Approvals of admin changes show up under Requests. https://www.facebook.com/business/help/353397428740939 [F] |

## Safe order of changes (add before remove)

1. **Find out who people are. Change nothing yet.** Who uses "Abigail Archer" day to day? Who is "Eazy Access", and which email does it use (Business Settings, People)?
2. **Lock the login that works.** Turn on 2FA with an authenticator app on info@eazyaccess.org's profile, save the recovery codes offline, then add a passkey.
3. **Make the profile honest. Don't add a new one.**
   - If "Abigail Archer" is Abu Aaliyah's: rename it to his everyday name, use a personal photo, and keep the same profile.
   - If it's someone else's: they keep it, and Abu Aaliyah adds his own single real-name profile.
4. **Add the real-name admins.** Give Abu Aaliyah's real profile, plus a second trusted real person if there is one, full access to the portfolio and to the Page directly. Each of them accepts and turns on 2FA.
5. **Check before removing anyone.** Each new admin logs out, logs back in and confirms they can see People and the Page.
6. **Require 2FA for everyone** in Security Centre.
7. **Only now remove the business-named "Eazy Access" user** from the portfolio. Remove access only. Don't delete any profile.
8. **Keep recovery papers ready:** certificate of incorporation (13205428), ID matching the admin's profile name, and a signed attestation.
9. **Instagram:** appeal through Meta's own route only, and keep it apart from the Facebook fixes.

## Don't

- Create a second profile for yourself, or any profile named after the business.
- Remove or demote the only working full-access admin before a real-name replacement has logged in and confirmed access.
- Delete the "Abigail Archer" profile while it is the portfolio's working admin.
- Open a new Instagram account with the same email, phone or device to replace @eazyaccessuk.
- Pay for Meta Verified or start business verification before the profile name matches real ID.
- Use third-party "account recovery" services, or share the login with anyone.
- Make all the changes in one sitting from a new device or VPN.

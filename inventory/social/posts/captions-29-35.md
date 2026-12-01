# Captions for notes 29–35 (approved by the owner, 29 Nov 2026)

Built only from the checked text in `notes.md` (quote or story, source, takeaway), in the same pattern as notes 01–28. Same closing line and hashtags on every one:

> A new note every day. Building a site? eazyaccess.org
>
> #webdesign #ux #smallbusinessuk

## 29
Toyota's production system goes back to Sakichi Toyoda's automatic loom, which stopped itself when a thread broke. Toyota calls the idea jidoka: stop the moment something is wrong, so bad work goes no further.
Toyota Motor Corporation, “Toyota Production System”

If a contact form can't send, it should say so instead of pretending it worked. Ours alerts us when a send fails.

## 30
“All these must be built with due reference to durability, convenience, and beauty.”
Vitruvius, The Ten Books on Architecture, Book I, ch. III

Two thousand years on, the brief for a website hasn't changed: it keeps working, it's easy to use, and it looks right.

## 31
“Programs must be written for people to read, and only incidentally for machines to execute.”
Harold Abelson and Gerald Jay Sussman, Structure and Interpretation of Computer Programs (1985)

Someone else may edit your site one day. We build it so they can read it, and you own the logins, so you can let them in.

## 32
“Making something look simple is easy. Making something simple to use is much harder.”
Government Digital Service, Government Design Principles, no. 4 (2012)

A clean look is the easy part. The work is in making a booking, a payment or a form simple to finish.

## 33
“Premature optimization is the root of all evil.”
Donald Knuth, “Structured Programming with go to Statements” (1974)

We measure a page before we try to speed it up, then fix whatever makes people wait.

## 34
“80-90% of the end-user response time is spent on the frontend. Start there.”
Steve Souders, “The Performance Golden Rule” (2012)

His own later check found it nearer three quarters, but the point stands. Most of the wait on a slow site is images, fonts and scripts, so that's where we look first.

## 35
“Make each program do one thing well.”
M. D. McIlroy, E. N. Pinson and B. A. Tague, “UNIX Time-Sharing System: Foreword” (1978)

Pages are the same. That's why the home page is short and each project has a page of its own.

## Claim check
- 29 "Ours alerts us when a send fails": `src/contact.js` (lines 57–63, 163) sends an alert on a failed send, but only when `ALERT_URL` is set on the Worker. Checked 29 Nov 2026: `wrangler secret list` shows `ALERT_URL` is set. Fallback line if not: "Ours tells the visitor it didn't send and how else to reach us." (line 164).
- 31 "you own the logins": confirmed promise in CLAUDE.md (client owns domain, hosting and logins from day one).
- 33 "We measure a page before we try to speed it up": matches the Lighthouse rule in CLAUDE.md.
- 35 "each project has a page of its own": `pages/work/` has six project pages; true on the live site once the multi-page build is deployed.
- Everything else is quoted or attributed from `notes.md`.

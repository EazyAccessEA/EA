# December 2026: 3 posts a day on each of eazy/access's platforms

Calendar: `calendar-2026-12.csv` (180 rows: 30 days × 2 platforms × 3 slots). Platforms: Facebook Page and LinkedIn. Instagram @eazyaccessuk was disabled on 29 Nov 2026 (final), and Threads ran on it, so both were dropped from the calendar and the site (PR #46). X was dropped on 20 Nov; there is no TikTok or YouTube account. WhatsApp Status stays one post a day, by hand, outside this calendar. Built from `notes.md` only.

## Rules the calendar meets (checked by script)
- Every slot has a checked note with its source. Missing sources: 0.
- The same note is never used twice on a platform within 7 days (minimum gap 7 days). Each note is used at most 3 times in the month.
- One master per slot: all five platforms post the same note in the same slot, each cut to its own format.

## What changed from the existing order
- The one-a-day order (notes 11 to 41, 1 to 31 Dec) can't fill 3 a day on its own. In week one only about 14 notes are old enough to reuse.
- So notes 15, 17, 19 and 21 come forward to 4 to 7 Dec, and 41 lands on 27 Dec, not 31 Dec.
- From 28 Dec every slot is a repeat. 41 notes is the ceiling for this month. January at this rate needs about 21 new checked notes a week.

## Format (every post)
Shorts are made by `video/make_short.py` (the note 11 cut): drawing and quote on the ground `#F3F3F1`, dissolve to the black frame `#141416`, "What we learn from this" one line at a time, then the end card. All 41 are in `video/out-december/`.

Voice: Ollie (`en-GB-OllieMultilingualNeural`), mastered to −14 LUFS. Carousels are designed in Paper first, one beat per slide or more.

## Cuts per platform (check against each platform's current help pages before the first render)
| Platform | Slot 1 | Slot 2 | Slot 3 | Size |
|---|---|---|---|---|
| Facebook Page | Reel | Photo carousel | Reel | 1080×1920; 1080×1350 |
| LinkedIn | Document carousel (PDF) | Video | Document carousel | 1080×1350; video 1080×1920 |

Posting times are starting guesses (UK time). Week-one analytics replace them.

## Pass mark, week one
- Shorts: at least 30% of viewers still watching at 3 s.
- Carousels: at least 40% swipe-through.
- If either is under the mark, the hook frame is redesigned before week two.

## Scheduled so far (29 Nov 2026)
- Instagram @eazyaccessuk: appeal refused, account disabled for good on 29 Nov 2026 (no further review). Instagram and Threads are out of this calendar and off the site (PR #46).
- Facebook Page, Tue 1 Dec: 08:00 note 11 Reel, 12:30 note 05 photo carousel (alt text on all three), 19:00 note 07 Reel. The 08:30 note 11 carousel was booked earlier.
- LinkedIn company page, Tue 1 Dec: 12:00 note 05 video, 17:30 note 07 PDF (`posts/note-07/note-07-linkedin.pdf`, title "Note 07: Beatrice Warde, 1930"). The 08:30 note 11 post was booked earlier, so the calendar's 08:00 note 11 slot was skipped.
- Note 05's caption updated to "A new note every day" (it still said "every working day").
- Facebook Page, Wed 2 Dec: 08:00 note 12 Reel, 12:30 note 01 photo carousel (alt text on all three), 19:00 note 02 Reel. The 08:30 note 12 carousel was booked earlier.
- LinkedIn company page, Wed 2 Dec: 12:00 note 01 video, 17:30 note 02 PDF (`posts/note-02/note-02-linkedin.pdf`, title "Note 02: Beatrice Warde, 1930"). The calendar's 08:00 note 12 slot was skipped because 08:30 was already booked.
- Notes 01 and 02 captions posted with "A new note every day" (their caption.md files still say "every working day").
- Facebook Page, Thu 3 Dec: 08:00 note 13 Reel, 12:30 note 03 photo carousel (alt text on all three), 19:00 note 04 Reel. The 08:30 note 13 carousel was booked earlier.
- LinkedIn company page, Thu 3 Dec: 12:00 note 03 video, 17:30 note 04 PDF (`posts/note-04/note-04-linkedin.pdf`, title "Note 04: Massimo Vignelli, 2010"). The 08:30 note 13 post was booked earlier, so the calendar's 08:00 note 13 slot was skipped.
- Facebook Page, Fri 4 Dec: 08:00 note 14 Reel, 12:30 note 06 photo carousel (alt text on all three), 19:00 note 15 Reel. The 08:30 note 14 carousel was booked earlier.
- LinkedIn company page, Fri 4 Dec: 12:00 note 06 video, 17:30 note 15 PDF (title "Note 15: Tim Berners-Lee, 1998"). The 08:30 note 14 post was booked earlier, so the calendar's 08:00 note 14 slot was skipped.
- Facebook Page, Sat 5 Dec: 08:00 note 16 Reel, 12:30 note 08 photo carousel (alt text on all three), 19:00 note 17 Reel.
- LinkedIn company page, Sat 5 Dec: 08:00 note 16 PDF (title "Note 16: Paul Fitts, 1954"), 12:00 note 08 video, 17:30 note 17 PDF (title "Note 17: Jon Postel, 1981").
- Facebook Page, Sun 6 Dec: 08:00 note 18 Reel, 12:30 note 09 photo carousel (alt text on all three), 19:00 note 19 Reel.
- LinkedIn company page, Sun 6 Dec: 08:00 note 18 PDF (title "Note 18: NASA, 1990"), 12:00 note 09 video, 17:30 note 19 PDF (title "Note 19: Jakob Nielsen, 2000").
- Facebook Page, Mon 7 Dec: 08:00 note 20 Reel, 12:30 note 10 photo carousel (alt text on all three), 19:00 note 21 Reel.
- LinkedIn company page, Mon 7 Dec: 08:00 note 20 PDF (title "Note 20: John Snow, 1855"), 12:00 note 10 video, 17:30 note 21 PDF (title "Note 21: Ward Cunningham, 1992").
- 3–7 Dec checked against both scheduled lists on 29 Nov after scheduling: every slot above is there once, no duplicates. Meta's boost offer declined each time ("Maybe later"); no Facebook story sharing.
- Facebook Page, Tue 8 Dec: 08:00 note 22 Reel, 12:30 note 05 photo carousel (alt text on all three), 19:00 note 07 Reel.
- LinkedIn company page, Tue 8 Dec: 08:00 note 22 video, 12:00 note 05 video, 17:30 note 07 PDF (title "Note 07: Beatrice Warde, 1930").
- Facebook Page, Wed 9 Dec: 08:00 note 23 Reel, 12:30 note 11 photo carousel (alt text on all three), 19:00 note 01 Reel.
- LinkedIn company page, Wed 9 Dec: 08:00 note 23 video, 12:00 note 11 video, 17:30 note 01 PDF (title "Note 01: Don Norman, 2013").
- Facebook Page, Thu 10 Dec: 08:00 note 24 Reel, 12:30 note 02 photo carousel (alt text on all three), 19:00 note 12 Reel.
- LinkedIn company page, Thu 10 Dec: 08:00 note 24 video, 12:00 note 02 video, 17:30 note 12 PDF (title "Note 12: Richard Feynman, 1974").
- Facebook Page, Fri 11 Dec: 08:00 note 25 Reel, 12:30 note 03 photo carousel (alt text on all three), 19:00 note 04 Reel.
- LinkedIn company page, Fri 11 Dec: 08:00 note 25 video, 12:00 note 03 video, 17:30 note 04 PDF (title "Note 04: Massimo Vignelli, 2010").
- Facebook Page, Sat 12 Dec: 08:00 note 26 Reel, 12:30 note 13 photo carousel (alt text on all three), 19:00 note 06 Reel.
- LinkedIn company page, Sat 12 Dec: 08:00 note 26 video, 12:00 note 13 video, 17:30 note 06 PDF (title "Note 06: Mars Climate Orbiter Investigation Board, 1999"). LinkedIn limits titles to 58 characters, so the board's full name was shortened.
- Facebook Page, Sun 13 Dec: 08:00 note 27 Reel, 12:30 note 14 photo carousel (alt text on all three), 19:00 note 15 Reel.
- LinkedIn company page, Sun 13 Dec: 08:00 note 27 video, 12:00 note 14 video, 17:30 note 15 PDF (title "Note 15: Tim Berners-Lee, 1998").
- Facebook Page, Mon 14 Dec: 08:00 note 28 Reel, 12:30 note 08 photo carousel (alt text on all three), 19:00 note 16 Reel.
- LinkedIn company page, Mon 14 Dec: 08:00 note 28 video, 12:00 note 08 video, 17:30 note 16 PDF (title "Note 16: Paul Fitts, 1954").
- Facebook Sun 13 Dec 12:30 (note 14 carousel): Meta showed "Unable to publish post" after Schedule, but the Planner lists it once at 12:30, so it was not retried. Its alt text could not be re-checked after the error.
- 8–14 Dec checked against both scheduled lists on 29 Nov after scheduling: all 42 slots are there once, no duplicates. Meta's boost offer declined each time ("Maybe later"); no Facebook story sharing.
- Facebook Page, Tue 15 Dec: 08:00 note 29 Reel, 12:30 note 17 photo carousel (alt text on all three), 19:00 note 09 Reel.
- LinkedIn company page, Tue 15 Dec: 08:00 note 29 video, 12:00 note 17 video, 17:30 note 09 PDF (title "Note 09: George Orwell, 1946").
- Facebook Page, Wed 16 Dec: 08:00 note 30 Reel, 12:30 note 18 photo carousel (alt text on all three), 19:00 note 19 Reel.
- LinkedIn company page, Wed 16 Dec: 08:00 note 30 video, 12:00 note 18 video, 17:30 note 19 PDF (title "Note 19: Jakob Nielsen, 2000").
- Facebook Page, Thu 17 Dec: 08:00 note 31 Reel, 12:30 note 10 photo carousel (alt text on all three), 19:00 note 20 Reel.
- LinkedIn company page, Thu 17 Dec: 08:00 note 31 video, 12:00 note 10 video, 17:30 note 20 PDF (title "Note 20: John Snow, 1855").
- Facebook Page, Fri 18 Dec: 08:00 note 32 Reel, 12:30 note 21 photo carousel (alt text on all three), 19:00 note 05 Reel.
- LinkedIn company page, Fri 18 Dec: 08:00 note 32 video, 12:00 note 21 video, 17:30 note 05 PDF (title "Note 05: Steve Krug, 2014").
- Facebook Page, Sat 19 Dec: 08:00 note 33 Reel, 12:30 note 07 photo carousel (alt text on all three), 19:00 note 22 Reel.
- LinkedIn company page, Sat 19 Dec: 08:00 note 33 video, 12:00 note 07 video, 17:30 note 22 video.
- Facebook Page, Sun 20 Dec: 08:00 note 34 Reel, 12:30 note 01 photo carousel (alt text on all three). NOT booked: 19:00 note 11 Reel (Meta's Reels upload stuck at 0% on every try, see below).
- LinkedIn company page, Sun 20 Dec: 08:00 note 34 video, 12:00 note 01 video, 17:30 note 11 PDF (title "Note 11: William Morris, 1880").
- Facebook Page, Mon 21 Dec: NOT booked: 08:00 note 35 Reel, 12:30 note 23 Reel, 19:00 note 02 Reel (Meta's Reels upload stuck at 0%).
- LinkedIn company page, Mon 21 Dec: 08:00 note 35 video, 12:00 note 23 video, 17:30 note 02 PDF (title "Note 02: Beatrice Warde, 1930").
- 15–21 Dec checked against both scheduled lists on 29 Nov after scheduling: LinkedIn has all 21 slots once; the Facebook Planner has 17 of 21, each once. After nine Reels went through, the Reels composer stopped uploading (stuck at 0%, no upload request sent) for notes 11 and 35, in two tabs; photo uploads still worked. The four Facebook Reels (Sun 20 19:00 note 11; Mon 21 08:00 note 35, 12:30 note 23, 19:00 note 02) still need booking. Meta's boost offer declined each time ("Maybe later"); no Facebook story sharing.
- Facebook Page, Tue 22 Dec: 08:00 note 36 Reel, 12:30 note 12 photo carousel (alt text on all three), 19:00 note 24 Reel.
- LinkedIn company page, Tue 22 Dec: 08:00 note 36 video, 12:00 note 12 video, 17:30 note 24 video.
- Facebook Page, Wed 23 Dec: 08:00 note 37 Reel, 12:30 note 03 photo carousel (alt text on all three), 19:00 note 04 Reel.
- LinkedIn company page, Wed 23 Dec: 08:00 note 37 video, 12:00 note 03 video, 17:30 note 04 PDF (title "Note 04: Massimo Vignelli, 2010").
- Facebook Page, Thu 24 Dec: 08:00 note 38 Reel, 12:30 note 25 Reel. NOT booked: 19:00 note 06 Reel (Meta's Reels upload stuck at 0%, see below).
- LinkedIn company page, Thu 24 Dec: 08:00 note 38 video, 12:00 note 25 video, 17:30 note 06 PDF (title "Note 06: Mars Climate Orbiter Investigation Board, 1999").
- Facebook Page, Fri 25 Dec: 12:30 note 13 photo carousel (alt text on all three). NOT booked: 08:00 note 39 Reel, 19:00 note 26 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Fri 25 Dec: 08:00 note 39 video, 12:00 note 13 video, 17:30 note 26 video.
- Facebook Page, Sat 26 Dec: 12:30 note 14 photo carousel (alt text on all three). NOT booked: 08:00 note 40 Reel, 19:00 note 15 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Sat 26 Dec: 08:00 note 40 video, 12:00 note 14 video, 17:30 note 15 PDF (title "Note 15: Tim Berners-Lee, 1998").
- Facebook Page, Sun 27 Dec: NOT booked: 08:00 note 41 Reel, 12:30 note 27 Reel, 19:00 note 08 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Sun 27 Dec: 08:00 note 41 video, 12:00 note 27 video, 17:30 note 08 PDF (title "Note 08: Charles Eames, 1972").
- Facebook Page, Mon 28 Dec: NOT booked: 08:00 note 16 Reel, 12:30 note 28 Reel, 19:00 note 09 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Mon 28 Dec: 08:00 note 16 PDF (title "Note 16: Paul Fitts, 1954"), 12:00 note 28 video, 17:30 note 09 PDF (title "Note 09: George Orwell, 1946").
- Facebook Page, Tue 29 Dec: NOT booked: 08:00 note 17 Reel, 12:30 note 29 Reel, 19:00 note 18 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Tue 29 Dec: 08:00 note 17 PDF (title "Note 17: Jon Postel, 1981"), 12:00 note 29 video, 17:30 note 18 PDF (title "Note 18: NASA, 1990").
- Facebook Page, Wed 30 Dec: NOT booked: 08:00 note 19 Reel, 12:30 note 30 Reel, 19:00 note 10 Reel (Reels upload stuck at 0%).
- LinkedIn company page, Wed 30 Dec: 08:00 note 19 PDF (title "Note 19: Jakob Nielsen, 2000"), 12:00 note 30 video, 17:30 note 10 PDF (title "Note 10: Ariane 5 Flight 501 Inquiry Board, 1996").
- Left over from last week, still NOT booked on the Facebook Page: Sun 20 Dec 19:00 note 11 Reel; Mon 21 Dec 08:00 note 35, 12:30 note 23, 19:00 note 02 Reels (the Reels upload stuck again before they were reached).
- 22–30 Dec checked against both scheduled lists on 30 Nov after scheduling: LinkedIn has all 27 slots once; the Facebook Planner has 10 of 27, each once. Seven Reels uploaded, then the Reels composer stuck at 0% on note 06, in two tabs; the 17 Facebook Reels above plus the four left over from last week still need booking. Meta's photo-post date picker would not go past 29 Dec (30 and 31 greyed out on 30 Nov); the Reels picker allowed them. Meta's boost offer declined each time ("Maybe later"); no Facebook story sharing.
- Facebook Page, Sun 20 Dec 19:00: note 11 Reel booked (1 Dec 2026).
- Facebook Page, Mon 21 Dec 08:00: note 35 Reel booked (1 Dec 2026).
- Facebook Page, Mon 21 Dec 12:30: note 23 Reel booked (1 Dec 2026).
- Facebook Page, Mon 21 Dec 19:00: note 02 Reel booked (1 Dec 2026).
- Facebook Page, Thu 24 Dec 19:00: note 06 Reel booked (1 Dec 2026).
- Facebook Page, Fri 25 Dec 08:00: note 39 Reel booked (1 Dec 2026).
- Facebook Page, Fri 25 Dec 19:00: note 26 Reel booked (1 Dec 2026).
- 20–25 Dec checked in the Facebook Planner on 1 Dec after scheduling: 08:00, 12:30 and 19:00 are there once each on every day (Sat 26 still has only 12:30). All seven uploads reached 100% on the first try, with no 0% stall. No boost offer appeared, and no story sharing was used.

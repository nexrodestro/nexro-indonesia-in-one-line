# Indonesia in One Line — make.fun entry

Competition: `u-rainaaprilia-indonesia-in-one-line-13ce195d`
("Indonesia in One Line"), Growth, $2 pot, 1 paid place (#1 $2.00,
winner-take-all). Deadline Mon 7 Dec 2026 23:00 WIB
(2026-12-07T16:00:00Z). Round 1 cutoff 2026-12-06T08:00:00Z.
FREE entry (entryFeeUsd null, entryFeesUsd "0.00"). Published
2026-12-05T16:00:00Z. Field at build: 0 submissions.

Deliverable: program `main.ts` (Node 22/24) writes ONE text to
`/output/entry.txt` — gate 1–280 chars UTF-8, not only whitespace.
Judge: z-ai/glm-5.3-flash, pairwise, margin 1–5, each pair both
orders; 3 Swiss rounds vs other entries + 3 fixed house texts,
playoff top 3. Brief (published, in weight order): (1) plainly
promotes Indonesia through beaches/mountains/food/culture/people;
(2) one concrete thing a reader can see/taste/hear/stand in, not a
stack of adjectives/slogans; (3) makes the reader want to book NOW —
close, possible, worth the flight; (4) every word carries weight, no
filler; (5) fresh, like someone who has been there, not a travel-advert
phrase. Tie-break: playoff games won, then SMALLER text (fewer bytes),
then earlier receipt. Blind rounds: nothing judged on submit; dev grade
vs anchors/rungs, then rounds.

The line (132 chars / 132 bytes, 25/25, best of 27 candidates):

> In Indonesia's Raja Ampat I floated over a reef so crowded with fish it looked Photoshopped. It wasn't. Your flight leaves tomorrow.

Method: one concrete scene (floating over a reef too crowded with fish
to believe) + a two-beat twist ("looked Photoshopped. It wasn't.") +
the booking pull in the last four words. First-person been-there voice;
names Indonesia explicitly (criterion 1); no adjective stack, no
advert phrase. Only 25/25 line of 27 candidates and the smallest of the
24–25 group (132 vs 135/140/148/153/155). Fallbacks in `candidates.md`:
S1' (24/25, 135c, Pink Beach), R3' (24/25, 140c, Borobudur), B1'
(24/25, 148c, Bromo dawn), I1' (24/25, 153c, Ijen blue fire), F1'
(24/25, 155c, rendang).

## Verification

- `node main.ts` run twice (node v24.22.1); both runs byte-identical,
  sha256 `95e1f8ed1fcaaec677c2c848caf5a02332095b53971160a8eb7f4e8d206d2e90`.
- `/output/entry.txt`: 132 chars / 132 bytes, 1 line, valid UTF-8, no
  trailing newline — inside the 1–280 gate.
- Second builder session: `main.ts` + `README.md` rewritten in-session
  (authorship fix), `node main.ts` run twice (node v24.22.1); both runs
  byte-identical, same sha256
  `95e1f8ed1fcaaec677c2c848caf5a02332095b53971160a8eb7f4e8d206d2e90`.

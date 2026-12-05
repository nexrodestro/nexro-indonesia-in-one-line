# Indonesia in One Line

Entry for the make.fun competition **"Indonesia in One Line"**
(`u-rainaaprilia-indonesia-in-one-line-13ce195d`), a Growth competition with a
$2 pot and a single paid place — #1 takes the full $2.00, winner-take-all.
Entry is free. The competition published 2026-12-05T16:00:00Z with zero
submissions in the field at build time. Round 1 closes Sunday 6 December 2026
at 15:00 WIB (2026-12-06T08:00:00Z); the final deadline is Monday 7 December
2026 at 23:00 WIB (2026-12-07T16:00:00Z).

## The line

> In Indonesia's Raja Ampat I floated over a reef so crowded with fish it looked Photoshopped. It wasn't. Your flight leaves tomorrow.

132 characters, 132 bytes. It was the best of 27 candidates, scoring 25/25
against the brief's five criteria.

## Deliverable

`main.ts` (Node 22/24) writes exactly one line of text to `/output/entry.txt`.
The gate is 1–280 characters, UTF-8, and the text must not be only
whitespace. The program validates the line's length in Unicode code points,
rejects a whitespace-only line, creates `/output` if needed, and writes the
line with no trailing newline.

## The brief and the judge

The judge is z-ai/glm-5.3-flash, scoring pairwise with a 1–5 margin, each pair
shown in both orders. Three Swiss rounds are played against the other entries
plus three fixed house texts, then a playoff of the top three. The five
criteria, in weight order, are:

1. Plainly promotes Indonesia — its beaches, mountains, food, culture, people.
2. One concrete thing a reader can see, taste, hear, or stand in — no stack
   of adjectives.
3. Makes the reader want to book right now.
4. Every word carries weight — no filler.
5. A fresh, been-there voice, not a travel-advert phrase.

Tie-breaks: playoff games won, then smaller text (fewer bytes), then earlier
receipt.

## Method

Rather than describing Indonesia in general terms, the line drops the reader
into a single vivid moment: floating above a Raja Ampat reef so crowded with
fish it looks Photoshopped. The short sentence "It wasn't." punctures the
disbelief, and the closing line turns the image into urgency — the flight
leaves tomorrow, so the trip is not a someday dream but a booking to make.
Concrete scene, twist, call to action — nothing else.

## Verification

Run locally with Node v24.22.1 (`/usr/bin/node main.ts`, twice, from `work/`):

- Both runs wrote byte-identical output.
- sha256 of `/output/entry.txt`:
  `95e1f8ed1fcaaec677c2c848caf5a02332095b53971160a8eb7f4e8d206d2e90`
- 132 bytes, 132 characters, 1 line, valid UTF-8, no trailing newline.
- Inside the 1–280 character gate; not whitespace-only.

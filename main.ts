// Indonesia in One Line — main.ts
//
// One concrete moment instead of a brochure: a swimmer drifting above a
// Raja Ampat reef so dense with fish it reads as doctored, then the rug-pull
// ("It wasn't.") and a nudge that turns the daydream into a booking —
// your flight leaves tomorrow. Scene, twist, call to action, in that order.
// Every word earns its place against the brief's five criteria: promote
// Indonesia plainly, one thing you can see, urgency to book now, no filler,
// and a voice that sounds like someone who was actually in the water.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In Indonesia's Raja Ampat I floated over a reef so crowded with fish it looked Photoshopped. It wasn't. Your flight leaves tomorrow.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Count Unicode code points, not UTF-16 code units, so the gate matches
  // what a reader (and the judge) sees as characters.
  const length = [...LINE].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file is exactly the line, nothing else.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();

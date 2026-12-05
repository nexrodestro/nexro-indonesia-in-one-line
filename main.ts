// Indonesia in One Line: one concrete scene that makes a first-time
// reader want to book a flight. The line is a named place (Raja Ampat,
// Indonesia) + one sense (floating over a reef too crowded with fish to
// believe) + a two-beat twist ("looked Photoshopped. It wasn't.") + the
// booking pull in the last four words. First-person been-there voice;
// names Indonesia explicitly (judge criterion 1); no adjective stack,
// no travel-advert phrase.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In Indonesia's Raja Ampat I floated over a reef so crowded with fish it looked Photoshopped. It wasn't. Your flight leaves tomorrow.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} chars outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

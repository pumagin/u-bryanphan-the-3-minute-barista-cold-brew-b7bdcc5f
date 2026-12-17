// The 3-Minute Barista Cold Brew Concentrate Formula
// One recipe, at most 180 characters, written to /output/entry.txt.
//
// Design notes (why these numbers):
// - 100g coffee to 800g water is a clean 1:8 concentrate ratio a home
//   brewer can scale on a kitchen scale without fractions.
// - Coarse, sea-salt-size grounds extract slowly and evenly in cold
//   water, so a 14-hour steep at about 20C lands sweet rather than sour
//   (too short / too fine) or harsh (too long / too warm).
// - Stirring once for 10 seconds wets every ground; a lid keeps the jar
//   clean and the temperature steady, so the cup repeats batch to batch.
// - Filtering twice through paper removes the fine silt that makes cold
//   brew taste muddy.
// - The pro secret: never squeeze or press the spent grounds. The last
//   liquid wrung out of them carries the bitter, ashy compounds; letting
//   it drain by gravity keeps the concentrate clean.
// - Diluting 1 part concentrate to 2 parts water over ice brings the
//   1:8 concentrate back to roughly drinking strength (about 1:24 total
//   once the ice melts a little), balanced and ready to serve.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision after the first run (177 chars): traded the flourish
// "bitterness hides there" for two repeatability details a beginner
// needs spelled out — filtered water, and "lid on" instead of "lid" —
// landing at the same 177 characters with nothing vague left.
const recipe =
  "100g coarse coffee (sea-salt size)+800g filtered 20°C water in jar (1:8). " +
  "Stir 10s, lid on, steep 14h. Paper-filter twice; never squeeze " +
  "grounds—bitterness. Dilute 1:2 over ice.";

if ([...recipe].length > 180) {
  throw new Error(`recipe is ${[...recipe].length} characters, cap is 180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`${[...recipe].length} chars: ${recipe}`);

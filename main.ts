// Rename the Planet — make.fun bounty u-motasimfuad-rename-the-planet-094b0369
// One line, under 200 characters: a new name for a planet plus the reason,
// in the same breath.
//
// Usage: node main.ts
// Writes the line to /output/entry.txt and prints it with its character count.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  'Rename Saturn to "The Solar System\'s Fidget Spinner" — it just sits there spinning its rings all day while doing absolutely no work.';

// --- Validation gate -------------------------------------------------------
if (typeof LINE !== "string" || LINE.length === 0) {
  console.error("error: LINE must not be empty");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: LINE must be a single line");
  process.exit(1);
}
if (LINE.length > 200) {
  console.error(`error: LINE is ${LINE.length} characters, over the 200 limit`);
  process.exit(1);
}
if (LINE.length < 1) {
  console.error("error: LINE is too short");
  process.exit(1);
}

// --- Output ----------------------------------------------------------------
const outDir = "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${LINE.length} / 200`);
console.log(`Wrote ${outFile}`);

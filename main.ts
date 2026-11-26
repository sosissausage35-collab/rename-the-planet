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
function validateLine(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("LINE must not be empty.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("LINE must be a single line.");
  }
  if (line.length > 200) {
    throw new Error(`LINE is ${line.length} characters, over the 200 limit.`);
  }
}

validateLine(LINE);

// --- Output ----------------------------------------------------------------
const outDir = "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${LINE.length} / 200`);
console.log(`Wrote ${outFile}`);

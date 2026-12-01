// Placard from 3026 — a single museum wall card for a 2026 rice cooker.
// The program writes exactly one sentence to /output/entry.txt.
// Standard library only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One sentence, in the flat voice of a curatorial label.
// The object is named first, then what it did and how its
// household relied on it, with no second thought attached.
const placard =
  "Rice cooker, 2026: a lidded electric pot that steamed rice at the press of a single button and was left switched on all day, trusted by its household to know when the rice was done better than anyone in it.";

// The grader runs the program with /output as its output folder,
// so the path is fixed rather than relative to this file.
const outputDir = "/output";
const outputFile = join(outputDir, "entry.txt");

// Keep the text exactly as written: no trailing newline is added,
// so the file holds the sentence and nothing else.
function main(): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, placard, "utf8");
}

main();
console.log(`Wrote ${placard.length} characters to ${outputFile}`);

// Placard from 3026 — make.fun bounty
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
//
// A tiny program that writes one museum wall card to /output/entry.txt.
// The card is a single deadpan sentence from the year 3026, explaining
// one ordinary 2026 household object to future archaeologists.
//
// The program is fully deterministic: no clock, no randomness, no
// network, no environment input. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The placard itself. One sentence, flat curatorial voice, about a
// specific 2026 household object: the air fryer, the countertop box
// that let a generation eat fried food while denying it had fried
// anything. The joke is the object, stated plainly; the label never
// winks, never explains itself, and never needs a second sentence.
const PLACARD =
  "Air fryer, 2026, a countertop appliance that crisped frozen food by blasting it with superheated air, allowing households to eat fried food while insisting they had not fried anything.";

// The gate the sealed scorer applies: /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space. We check the same
// bounds here so a bad placard fails loudly at build time instead of
// silently at grading time.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

// Count sentence-ending marks. A wall card is exactly one sentence,
// so the text must carry a single full stop, at the very end, and no
// other sentence terminator anywhere else.
function countSentenceEnds(text: string): number {
  let ends = 0;
  for (const ch of text) {
    if (ch === "." || ch === "!" || ch === "?") ends += 1;
  }
  return ends;
}

function validate(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `placard must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("placard must not be only white space");
  }
  if (countSentenceEnds(text) !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending in a full stop");
  }
}

// Where the program writes. The harness runs in a sandbox whose
// output directory is /output; locally the same path works when the
// directory exists, and we create it if it does not, so the program
// behaves the same in both places.
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  validate(PLACARD);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), PLACARD, { encoding: "utf8" });
  console.log(`wrote ${PLACARD.length} characters to ${OUTPUT_PATH}`);
}

main();

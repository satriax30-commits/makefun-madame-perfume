// How to Make Madam Moiselle Perfume entry for make.fun
// (u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374).
// Writes exactly one original DIY perfume recipe to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";

// The recipe: all 14 public Madam Moiselle notes in canonical top-heart-
// base order (4/4/6), with per-note drop counts (3-2-2-2 / 3-2-2-1 /
// 2-2-2-1-1-1) in 30ml alcohol, macerated 3 weeks in the dark with daily
// shaking, plus the three safety notes that matter most at home:
// patch-test, citrus phototoxicity, and never applying the blend
// undiluted ("neat") on skin.
const ENTRY =
  "Madam Moiselle 30ml alcohol, drops: orange/mandarin/bergamot/orange blossom 3-2-2-2, Turkish rose/jasmine/ylang ylang/mimosa 3-2-2-1, patchouli/white musk/vanilla/vetiver/tonka/opoponax 2-2-2-1-1-1. Rest 3wks dark; shake daily. Patch-test; citrus phototoxic, no sun; never neat";

// Fail loudly instead of writing an entry the gate would reject.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-280 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

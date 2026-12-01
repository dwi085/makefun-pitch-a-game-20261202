// Pitch a Game in One Line — make.fun entry
// Writes a single 140-char-max pitch line to /output/entry.txt.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";

// Design notes (why this line works as a pitch):
// - Names the game up front: ECHO HARVEST.
// - Hook in one read: a city that only exists when it rains.
// - Punchline lands last: selling a map erases a street she loves,
//   so the core mechanic (map-making costs the world) is the pitch.

const PITCH =
  "ECHO HARVEST: a deaf cartographer maps a city that only exists when it rains \u2014 every map she sells erases a street she loves.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate from RULES.txt: UTF-8 text, 1-140 characters, one line, not only whitespace.
const chars = [...PITCH];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`pitch is ${chars.length} characters, must be 1-140`);
}
if (PITCH.trim().length === 0 || PITCH.includes("\n")) {
  throw new Error("pitch must be a single non-blank line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PITCH, "utf8");
console.log(`wrote ${chars.length} characters to ${OUT_FILE}`);

// SPDX-License-Identifier: MIT
// Pitch a Game in One Line — GRAVEYARD SHIFT
// One line, 140 characters max, pitching an original game idea to a publisher:
// name the game, show its hook, make an editor want to play it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a lighthouse keeper for ships that sail on land. The hook is the
// impossible image (ships on land, a lighthouse guiding them); the concrete
// play moment is rescuing crews who then join your tower; the stakes are the
// fog hunting them one by one. Named game + mechanic + twist + stakes, one
// sentence, no filler, no hype adjectives.
const ENTRY =
  "GRAVEYARD SHIFT: run a lighthouse for ships that sail on land \u2014 every crew you save joins your tower, and the fog hunts them one by one.";

// Gate: single line, 1-140 chars, non-blank (kit gate: /output/entry.txt is
// UTF-8 text of 1 to 140 characters, not only white space).
if (typeof ENTRY !== "string" || ENTRY.trim().length === 0) {
  throw new Error("entry must be non-blank");
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Binding grader rule: mkdir the output dir FIRST and write ONLY to
// $MAKEFUN_OUTPUT_DIR (default /output). No relative write, no "." fallback,
// no try/catch fallback — the grader runs with cwd=/ on a read-only fs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry (${ENTRY.length} chars): ${ENTRY}`);

// The One-Liner Room: Funniest Programmer Joke — one line of programmer
// comedy, capped at 140 characters. The program checks the joke against
// the kit gate (1–140 characters, one sentence, one line) and writes it
// to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I fixed the bug in my 2019 commit, reverted the fix, and git blame says I've maintained it ever since.";

const CHAR_LIMIT = 140;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// The punchline lands in the last clause ("maintained it ever since"),
// so the single-sentence check also guards the joke's shape: one
// terminator, at the very end, and nowhere else.
const stops = ENTRY.match(/[.!?]/g) ?? [];
if (stops.length !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a period.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);

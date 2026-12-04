import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Missing Deadline Excuse-Off — one sentence, at most 30 words.
// Chosen by internal duels under the published judge brief:
// 1 scene (refactoring the deadline itself) + 1 numeric detail (47)
// + a twist that changes the consequence (the miss multiplies: all 47 late).
// Non-template frame: denial + refactor, not the saturated
// "Sorry — I hallucinated / delegated / deleted ..." opening.
const LINE =
  "I didn't miss the deadline — I refactored it into 47 smaller deadlines, and all 47 are now late too.";

// Gate: the bounty requires one sentence of 1-200 UTF-8 characters,
// not blank. Fails fast instead of writing an invalid entry.
function validateLength(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
}

// Gate: exactly one sentence — no newline, ends with a period.
function validateSingleSentence(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line with no newline.");
  }
  if (!line.endsWith(".")) {
    throw new Error("Entry must end with a period.");
  }
}

// Gate: at most 30 words — the bounty caps the sentence at 30 words.
function validateWordCount(line: string): void {
  const words = line.trim().split(/\s+/).length;
  if (words > 30) {
    throw new Error(`Entry must be at most 30 words, got ${words}.`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR;
if (!outDir) {
  console.error("Set MAKEFUN_OUTPUT_DIR (or OUT_DIR) to the output directory.");
  process.exit(1);
}

validateLength(LINE);
validateSingleSentence(LINE);
validateWordCount(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

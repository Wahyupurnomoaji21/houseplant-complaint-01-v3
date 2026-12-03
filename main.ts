// The Houseplant's Complaint, One Line — v3 entry for make.fun.
//
// A one-star review, not a plea and not a resignation: the plant rates
// its owner the way a disappointed customer rates a hotel. The twist is
// the plastic plant — the fake one gets watered twice a week, while the
// living one never does. The joke lands on the very last word.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Eighty-eight characters, eighteen words: a review with a verdict,
// evidence, and a sentence. "Never" does the work — it turns a watering
// schedule into a character judgement. Verified from /tmp: exit 0,
// entry.txt byte-identical to this line.
const REVIEW =
  "One star. You watered the plastic plant twice this week and me — the living one — never.";

// The competition's own gate for a one-line entry.
const GATE = { minChars: 1, maxChars: 199, maxWords: 20 } as const;

function tokensOf(line: string): string[] {
  return line.trim().split(/\s+/);
}

function validate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.length < GATE.minChars || line.length > GATE.maxChars) {
    throw new Error(
      `entry must be ${GATE.minChars}-${GATE.maxChars} characters, got ${line.length}`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/\s{2}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  const words = tokensOf(line);
  if (words.length > GATE.maxWords) {
    throw new Error(`entry must be at most ${GATE.maxWords} words, got ${words.length}`);
  }
}

validate(REVIEW);

// Resolve the output directory from the environment first, so the grader
// can point it anywhere; fall back to output/ beside this file, never a
// bare relative path (the grader runs from another directory).
const here = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
  process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : join(here, "output");

mkdirSync(outDir, { recursive: true });

const dest = join(outDir, "entry.txt");
writeFileSync(dest, REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} characters (${tokensOf(REVIEW).length} words) to ${dest}`);

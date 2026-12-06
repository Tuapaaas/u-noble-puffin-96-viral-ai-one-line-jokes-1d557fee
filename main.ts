// Viral AI One-Line Jokes — make.fun entry.
// Writes one original one-line AI joke to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Gate: UTF-8, 1-280 chars,
// a single line, not only whitespace. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: an AI in therapy, diagnosed with overfitting —
// memorizing its training data (its "childhood") instead of
// generalizing from it. The punchline lands on the one thing
// memorizing never teaches you: anything at all.
const JOKE =
  "My therapist says I overfit my childhood: I memorized every detail of it and learned absolutely nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const chars = [...JOKE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (JOKE.includes("\n") || !JOKE.trim()) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);

// u-zeroxfive-funniest-autocorrect-fail-ddf82154 — "Funniest Autocorrect Fail"
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, standard library only, zero network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "I'm here for you, please kill me anytime you need to talk.";

// The gate requires 1–199 characters, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and confirm the file is byte-identical to the line, no newline.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the line byte-for-byte");
}
console.log(`wrote ${outFile}`);

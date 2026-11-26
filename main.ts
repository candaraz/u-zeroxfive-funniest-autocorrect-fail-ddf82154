// SPDX-License-Identifier: MIT
// Entrypoint for the Funniest Autocorrect Fail entry: prints entry.txt
// exactly as stored, byte for byte, with nothing added or trimmed.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryFile = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const entryText = readFileSync(entryFile, "utf8");
process.stdout.write(entryText);

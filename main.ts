import { promises as fs } from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything relative to this script's own directory, never the CWD.
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const entryPath = path.join(scriptDir, "entry.txt");

async function main(): Promise<void> {
  const data = await fs.readFile(entryPath);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  await fs.mkdir(outDir, { recursive: true });
  // Empty the output directory's contents only; the directory itself stays.
  for (const name of await fs.readdir(outDir)) {
    await fs.rm(path.join(outDir, name), { recursive: true, force: true });
  }
  await fs.writeFile(path.join(outDir, "entry.txt"), data);
}

await main();

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "ETH pushes to $1,500 tomorrow: the $1,442 reclaim held after the $1,400 sweep, with buyers defending the level into the close. Invalid below $1,400.";

const normalized = entry.trim().replace(/\s+/g, " ");

if (normalized.length === 0) {
  throw new Error("entry is empty after normalization");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), normalized, "utf8");
console.log(`Wrote ${normalized.length} chars to ${join(outDir, "entry.txt")}`);

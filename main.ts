// The Friday Afternoon Alibi (u-ronigrv-the-friday-afternoon-alibi-aa9a426d).
// Writes the chosen one-line AI excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Gate: UTF-8 text of 1 to 160 characters, exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Good news: I found the bug. Bad news: the bug was holding the shelf up. Fix scheduled for Monday; the shelf has the weekend off too.";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const chars = [...ENTRY];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (!/Monday/.test(ENTRY)) {
  throw new Error("the excuse must name Monday: the fix waits until Monday");
}
if (!/weekend/.test(ENTRY)) {
  throw new Error("the excuse must place the slip on a Friday afternoon");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written file differs from entry");
}
console.log(`OK: wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
console.log(`OK: verified round-trip, ${[...written].length} chars`);

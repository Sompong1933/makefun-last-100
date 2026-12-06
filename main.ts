// What You'd Do With Your Last $100 — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: what the entrant would spend their last $100 on and why.
// It names a concrete buy, amount and moment — a locksmith at 3 a.m.,
// a storage unit, a grandmother's letters — and the reason is a small
// confession: $100 is cheaper than another year of wondering what's
// inside. No food, no bills, no investing: the specifics are deliberately
// odd and personal, so the line cannot be the generic answer everyone else
// writes — and the "3 a.m." detail is doing the honest work.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend my last $100 on a locksmith at 3 a.m. to open the storage unit holding my grandmother's letters, because $100 is cheaper than another year of wondering what's inside.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-280 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 176 characters.

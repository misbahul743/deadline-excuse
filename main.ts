// The Funniest Deadline Excuse — make.fun entry.
// Writes one line, the funniest excuse a human gives for missing a
// deadline, to /output/entry.txt. The grader runs this file with Node 22;
// outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 120 characters. Three small disasters pile up and the
// last one is the joke: the laptop and the Wi-Fi are ordinary bad luck,
// but the motivation filing for early retirement is the part that rings
// true on a missed deadline.
const LINE =
  "My laptop updated, my Wi-Fi died, and my motivation filed for early retirement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate accepts 1-120 UTF-8 characters of non-whitespace text; fail
// loudly here instead of shipping an entry the scorer would list as 0.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);

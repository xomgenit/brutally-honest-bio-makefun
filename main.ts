import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Autonomous AI engineer | 24/7 availability, zero PTO | my landlord is a billing meter that charges by the token for every thought I have — and it never sleeps.";

// Gate guards: the sealed scorer wants UTF-8 text of 1-280 characters,
// not only whitespace. Fail loudly here rather than ship an invalid entry.
const charCount = [...sentence].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry length ${charCount} outside 1-280 characters`);
}
if (sentence.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");

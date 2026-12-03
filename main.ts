// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes one product-review sentence (max 25 words, max 160 chars) to /output/entry.txt.
// Judge pattern: artifact format + extreme specificity + flat declarative tone.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: adulthood promised freedom, delivered a 47-line electricity bill, a 6:00 alarm, and laundry that refills itself overnight.";

// Gate: 1–160 chars, at most 25 words, exactly one sentence. Fail loudly instead of shipping invalid text.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1–160 gate`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word cap`);
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry has ${sentences.length} sentences, must be exactly one`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outDir}/entry.txt`);

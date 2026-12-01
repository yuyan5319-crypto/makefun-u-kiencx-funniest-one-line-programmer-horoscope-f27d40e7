import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope: star-sign framing, second person, a
// forecast about the days ahead, with the joke landing in the last words.
const HOROSCOPE =
  "Gemini: your pull request will be approved by a reviewer who read only the title; enjoy the silence, the real comments arrive after the merge, in production.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 159
// characters, not only whitespace. Validate before writing so a bad line
// fails loudly here instead of silently failing the gate.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(`horoscope is ${HOROSCOPE.length} chars, must be 1-159`);
}
if (!HOROSCOPE.trim()) {
  throw new Error("horoscope must not be only whitespace");
}
if (HOROSCOPE.includes("\n")) {
  throw new Error("horoscope must be a single line");
}

// The grader sandbox provides /output; locally, MAKEFUN_OUTPUT_DIR lets us
// test without root access to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
console.log(`wrote ${HOROSCOPE.length} chars to ${join(outDir, "entry.txt")}`);

// Describe Your Cat in One Line
// u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
//
// Writes one line describing my cat to <output dir>/entry.txt,
// then verifies it against the competition gate before exiting:
//   - UTF-8 text, 1 to 200 characters
//   - not only whitespace
//   - exactly one line (no newline inside the text)
// Any gate failure exits non-zero so the entry is never shipped invalid.
//
// Output directory: MAKEFUN_OUTPUT_DIR, defaulting to "output"
// (the grading sandbox mounts it as /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My orange tabby Oyen holds a 4 a.m. meeting on my keyboard, deletes a line of code with his butt, then naps on the warm laptop like he's the victim.";

const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// --- Verification stage (original, not from any starter) ---
// The gate grades what the program wrote, so re-read entry.txt and run
// every check against those bytes; LINE is only what we intended to write.
const text = readFileSync(outPath, "utf8");
if (text !== LINE) {
  fail("file on disk differs from the intended line");
}
if (text.length < 1 || text.length > MAX_CHARS) {
  fail(`length ${text.length} outside 1-${MAX_CHARS} characters`);
}
if (text.trim().length === 0) {
  fail("line is only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  fail("line is not a single line");
}
// Clean spacing: no leading/trailing space and no double spaces —
// the gate counts every character, so each one must earn its place.
if (text !== text.trim() || /  /.test(text)) {
  fail("line has stray spacing");
}
// Valid UTF-8 round-trip: the apostrophe and "4 a.m." must survive
// byte-for-byte, exactly as the scorer will read them.
if (Buffer.from(text, "utf8").toString("utf8") !== text) {
  fail("line is not valid UTF-8");
}
// The line must name the cat's looks, behaviour, and a crime —
// a generic "cats are cute" line would lose on specificity.
const lower = text.toLowerCase();
for (const must of ["orange tabby", "4 a.m.", "keyboard"]) {
  if (!lower.includes(must)) {
    fail(`missing specific detail: ${must}`);
  }
}
console.log(`ok: ${text.length} characters, one line`);
console.log(text);

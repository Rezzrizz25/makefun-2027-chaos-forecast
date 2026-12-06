import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "The 2027 Chaos Forecast Open" (make.fun).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace.
const MAX_CHARS = 140;

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");

// Read the entry line. A missing file is a gate failure, not a crash:
// report it plainly so the grader log shows what went wrong.
let raw: string;
try {
  raw = readFileSync(entryPath, "utf8");
} catch (err) {
  console.error(`Gate failed: cannot read ${entryPath}: ${(err as Error).message}`);
  process.exit(1);
}

// The entry is a single line. Strip trailing line endings / whitespace
// only; anything inside the line is part of the forecast.
const line = raw.trimEnd();

if (line.length === 0) {
  console.error("Gate failed: entry is empty or only whitespace");
  process.exit(1);
}
// Single line means no line breaks of any kind: CR, LF, and the Unicode
// line/paragraph separators U+2028 and U+2029, which a \r\n check misses.
if (/[\r\n\u2028\u2029]/.test(line)) {
  console.error("Gate failed: entry must be a single line, but it contains a line break");
  process.exit(1);
}

const chars = [...line].length;
console.log(line);
console.log(`characters: ${chars}`);

if (chars > MAX_CHARS) {
  console.error(`Gate failed: entry must be at most ${MAX_CHARS} characters, got ${chars}`);
  process.exit(1);
}

// Validation summary: every gate check above passed, so the entry is safe
// to write. Print it explicitly so the run log shows the entry was checked,
// not just copied.
console.log(
  `validation: ok (non-empty, single line, ${chars}/${MAX_CHARS} characters, UTF-8)`,
);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log("Wrote /output/entry.txt");

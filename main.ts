import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "The 2027 Chaos Forecast Open" (make.fun).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace.
const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "entry.txt"), "utf8").replace(/\r?\n$/, "");

const chars = [...line].length;
console.log(line);
console.log(`characters: ${chars}`);

if (chars < 1 || chars > 140) {
  console.error(`Gate failed: entry must be 1-140 characters, got ${chars}`);
  process.exit(1);
}
if (line.trim().length === 0) {
  console.error("Gate failed: entry is only whitespace");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log("Wrote /output/entry.txt");

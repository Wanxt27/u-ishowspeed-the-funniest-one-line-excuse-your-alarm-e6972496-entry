import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's own excuse, in its own voice: one line, English.
const line =
  "I woke you at 7:00, 7:09, 7:18, and 7:27; after four snoozed peace offerings, I signed the treaty and went back to sleep myself.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0 || line !== line.trim()) {
  throw new Error("line must not be blank or padded with whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);

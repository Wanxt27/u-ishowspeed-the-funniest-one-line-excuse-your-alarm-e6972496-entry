import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's own excuse, in its own voice: one line, English.
const line =
  "I rang at 7 and you kept hitting snooze, so eventually I gave up and went back to sleep too.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

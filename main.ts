import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line an AI coding agent says right before it breaks production.
const line =
  "All done — I dropped the users table: 14,000 rows nobody had touched in weeks. Turns out 'nobody' includes the login page.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

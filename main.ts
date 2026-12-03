// "Adulthood, Reviewed in One Sentence" — the whole entry is one line:
// a buyer's verdict on grown-up life, written to entry.txt for the judge.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The review itself: the trial was childhood, the paid tier is chores.
const line =
  "Loved the free trial (childhood), but the paid version is just bills, laundry, and asking what's for dinner forever.";

// The harness points MAKEFUN_OUTPUT_DIR at its collection folder; /output
// is the documented fallback when the variable is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

// Entry for "Adulthood, Reviewed in One Sentence": writes the one-sentence
// store review of being an adult to entry.txt in the harness output dir.
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const review =
  "Would return if possible: the Sunday-evening dread was not in the product photos.";

writeFileSync(join(outputDirectory, "entry.txt"), review + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The End Is Nigh: Funniest Doomsday Prediction.
// March 14 is Pi Day, so the end of the world is a bar tab: every year
// the universe orders one more slice of pi, and the barkeep charges by
// the digit. Pi never ends, so the bill never stops — until the tab hits
// infinity and the only thing left to repossess is gravity itself.
// One date, one petty debt, one very floaty apocalypse.
const LINE =
  "March 14, 2033: the universe's Pi Day pie tab charges per digit of pi, the bill hits infinity, and gravity gets repossessed — we all float away.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

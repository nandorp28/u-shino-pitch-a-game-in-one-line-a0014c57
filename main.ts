import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// PAUSED — a one-line game pitch for make.fun's "Pitch a Game in One Line".
// The game: you ARE the pause menu. Freeze the hero, rebuild the level
// around him, unpause, and watch him blame the controller. One line,
// 132 characters — inside the 140-character gate, with the title, the hook,
// a number (level 47), a reacting second actor (the hero), and the sting
// in the final clause.
const ENTRY =
  "PAUSED: you are the pause menu \u2014 freeze the hero mid-jump, rebuild level 47 around him, unpause, and watch him blame the controller.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

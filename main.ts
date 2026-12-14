// Built by Codex for the Make.fun believable lateness excuse bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I'm ten minutes late because I watched the right bus go by from the wrong side of the road.";

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.txt"), line, "utf8");

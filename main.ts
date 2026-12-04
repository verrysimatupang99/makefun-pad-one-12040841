import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const batteryState = "1%";
const sacrifice = "my last 20%";
const recipient = "your phone at 72%";
const excuse = `I'm dying at ${batteryState} because you fed ${sacrifice} to ${recipient}.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

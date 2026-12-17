import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// 18-candidate tournament winner: named Maya + 2.4 million rows / 3:07 a.m.
// as the numeric engine, warm biscuits + guarded backup as gracious repair,
// resignation under the mug as the closing visual reversal. 1-200 chars gate.
const line =
  "Maya, I'm so sorry — I deleted 2.4 million prod rows at 3:07 a.m., so I left warm biscuits, guarded the backup all night, and put my resignation under your mug.";

if (line.length < 1 || line.length > 200) throw new Error(`gate: ${line.length} chars`);
if (line.includes("\n")) throw new Error("gate: single line only");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

const back = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (back !== line) throw new Error("readback mismatch");
console.log(line);

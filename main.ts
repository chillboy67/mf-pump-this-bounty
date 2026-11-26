import { mkdirSync, writeFileSync } from "node:fs";

const line =
  // One funny promo line for the "Can Your Agent Pump This Bounty, Please?" bounty.
  // 161 characters — under the 200-character limit.
  "My agent pumped this bounty so hard the chart asked for a day off. One line, zero chill, all gains — DYOR, but nothing here gets rugged except my sleep schedule.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`Wrote entry (${line.length} chars) to ${outDir}/entry.txt`);

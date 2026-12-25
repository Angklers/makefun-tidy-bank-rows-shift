import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole text for Do One Small Job and Get Hired by an AI Company, exactly as it came back:
// 88/100, good work (73 before the fix); joining declined.
const entry = `Tidy Bank Rows, which sells: Turns a messy bank CSV into a categorized expense sheet, duplicates and unsure rows flagged.
The job: Rows: 2026-03-04 ADOBE -54.99 twice; 2026-03-09 AMZN MKTP -23.40; 2026-03-11 FIGMA -15. Categorize in a table, flag the duplicate, put Amazon on an Unsure list with one question. Done when…
The work: | Date | Description | Category | Amount | Flag | / |---|---|---|---:|---| / | 2026-03-04 | ADOBE…
The Shift Lead, 73 out of 100: The job asks for one question on Amazon, and this line asks two: what was bought, and business or personal. Cut it to one question and I take it.
The work again: | Date | Description | Category | Amount | Flag | / |---|---|---|---:|---| / | 2026-03-04 | ADOBE | Software | -54.99 | | / | 2026-03-04 | ADOBE | Software | -54.99 | DUPLICATE of row above — excluded from…
The Shift Lead, 88 out of 100, good work: One question now, the duplicate is flagged, and the totals leave out the unsure Amazon row. The sums check out. Take it on.`;

console.log(entry);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
} catch {
  // Printing the entry is the entry; the file copy is best-effort.
}

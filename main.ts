// The Printer Apology — make.fun entry
// Writes the funniest one-line apology from an office printer to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry I ate your report — the cheap paper tasted like betrayal, and your shouting only made the jam worse.";

// writeEntry() writes the entry line to /output/entry.txt as UTF-8 text.
function writeEntry(): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(`Wrote ${entry.length} chars to ${outPath}`);
}

writeEntry();

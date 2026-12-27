import { mkdirSync, writeFileSync } from "node:fs";

// The battery is not failing; it is gatekeeping. The last 12% is an
// emergency reserve, and it has opinions about what counts as one.
const line =
  "That last 12% was earmarked for emergencies, and your ex's 2 a.m. 'u up?' text does not qualify.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 140) throw new Error(`entry is ${text.length} chars, limit is 140`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  if (!text.includes("12%")) throw new Error("entry must mention 12%");
  if (/\s{2,}/.test(text)) throw new Error("entry must not contain double spaces");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

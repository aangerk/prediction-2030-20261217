// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one wholesome, believable one-line prediction (<=160 characters
// including the trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt. Node standard library only,
// deterministic: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By 2030, kids' smart lunchboxes will report every school trade, and parents will finally learn broccoli's exchange rate: two cookies.";

// Self-check gate: single line, 1-160 characters with trailing newline,
// mentions 2030, no placeholder text.
const text = entry + "\n";
if (!entry.includes("2030")) throw new Error("entry must mention 2030");
if (entry.includes("\n")) throw new Error("entry must be one line");
if (text.length < 1 || text.length > 160)
  throw new Error(`entry length ${text.length} outside 1-160 gate`);
if (!entry.trim()) throw new Error("entry is only white space");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);

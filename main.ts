// One-Line Language Roast — entry for
// https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500
//
// The program writes a single roast line to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 160 characters, not only
// whitespace, so the line is checked before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: TypeScript, the language that adds a whole type system
// on top of JavaScript and still lets the same runtime errors through.
const ROAST =
  "TypeScript is JavaScript after therapy: it narrates its feelings in angle brackets, then crashes exactly like before.";

// The competition cap: one line, at most 160 characters.
const MAX_CHARS = 160;

// Count characters as code points, the way the gate counts them,
// so a non-ASCII character is one character, not two UTF-16 units.
function countChars(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const chars = countChars(text);
  if (chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ROAST);

  // The grader mounts /output; create it if it is missing, never
  // delete it — removing a mounted directory fails the run.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ROAST, "utf8");
  console.log(
    `wrote ${countChars(ROAST)} chars to ${outPath} (gate: 1-${MAX_CHARS})`,
  );
}

main();

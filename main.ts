// Hot Take — one unhedged sentence on AI coding agents.
// Writes the entry line to /output/entry.txt, enforcing the 1-199 char gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "AI coding agents didn't replace senior engineers; they demoted them to full-time diff police for code nobody wrote.";

const OUT = "/output/entry.txt";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, must be 1-199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${OUT}`);

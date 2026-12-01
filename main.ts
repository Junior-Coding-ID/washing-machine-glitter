import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Read the one-line joke from entry.txt sitting next to this script.
const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

// The grader reads the entry from /output/entry.txt.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Wrote ${text.length} characters to /output/entry.txt`);
console.log("Entry ready for the judge.");

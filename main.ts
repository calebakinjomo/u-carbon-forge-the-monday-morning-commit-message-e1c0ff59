import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Monday morning commit message: the Friday deploy passed every test
// except the one called "Monday morning", so it gets reverted.
const ENTRY =
  "fix: revert the Friday deploy that passed every test except the one called 'Monday morning'";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from ENTRY");
}

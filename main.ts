// Placard from 3026 — deterministic single-sentence museum wall card.
// Writes the entry text to /output/entry.txt, byte-identical on every run.
// The sealed gate accepts UTF-8 text of 1 to 280 characters, not only white
// space, so the program validates its own output against that gate first
// and refuses to write an entry that could never be judged.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Oven clock, c. 2026: a four-digit display that blinked 00:00 after every power cut and was never corrected, no household having established which two buttons, pressed together, would set it.";

// One sentence: exactly one sentence-terminating full stop, at the end
// (the "c." abbreviation carries no terminator of its own).
const terminators = ENTRY.replace(/c\./g, "").match(/\./g) ?? [];
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

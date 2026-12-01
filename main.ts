// Placard from 3026 — deterministic single-sentence museum wall card.
// Writes the entry text to /output/entry.txt, byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Oven clock, c. 2026: a four-digit display that blinked 00:00 after every power cut and was never corrected, no household having established which two buttons, pressed together, would set it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

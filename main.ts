// The Funniest One-Line Thing Your Laptop Said Before Dying
// Chosen line: dying mid-update at 98%. It beats the visible field because
// it avoids every trope they already own (charger, history, tabs, flicker)
// and lands the punchline in a single word: "Ninety-eight." The voice is
// pure resigned laptop: it did everything right, and still died on the
// last two percent.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I was 98% done updating. Ninety-eight.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Sell Sunscreen to a Vampire — entry program.
// Writes one line (at most 199 characters) to /output/entry.txt:
// the pitch that sells sunscreen to a vampire.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SPF 10,000 — the only sunscreen that lets you enjoy brunch without becoming brunch. Garlic-free, sparkle-free, and daylight-approved by vampires.";

// The sealed scorer only accepts 1–199 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `entry line must be 1-199 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

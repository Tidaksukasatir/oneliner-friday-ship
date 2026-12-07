// The Friday Ship Lie-Off — one line, 140 characters or fewer.
// The most convincing lie a developer tells themselves right before
// shipping on a Friday: the one that gets the button pushed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Ship it Friday — if it breaks over the weekend, nobody's awake to blame me, and by Monday it's legacy code.";

// The gate only accepts 1–140 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

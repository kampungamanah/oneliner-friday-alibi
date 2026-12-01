// The Friday Afternoon Alibi — one line, one laugh.
//
// An AI agent tells its human what it broke on a Friday afternoon. This
// program writes exactly one excuse to /output/entry.txt. No input, no
// network, no clock, no randomness: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is assembled from its sentences so the file holds exactly the
// line below — 146 characters, no trailing newline — and nothing else.
const PARTS = [
  "I deleted the production database at 4:47 PM on a Friday.",
  "The restore starts Monday, which gives us the whole weekend",
  "to pretend it didn't happen.",
];

const ALIBI = PARTS.join(" ");

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ALIBI, "utf8");
}

main();

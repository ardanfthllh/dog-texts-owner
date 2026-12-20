// The Funniest Text Your Dog Would Send You
// A tiny program that writes one text message, from a dog to its owner,
// into entry.txt inside the output directory the harness gives us.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: a hostage negotiation, dog edition. One line only,
// lowercase the way a paw on a phone keyboard would actually type it.
const ENTRY_TEXT =
  "hi. i have your left shoe. no police. bring one walk + the cheese tax you owe me. shoe is unharmed. i licked it for proof of life.";

// The gate allows 1 to 160 characters; we keep a safety margin under it.
const MAX_CHARACTERS = 160;

function resolveOutputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "";
  const trimmed = fromEnv.trim();
  return trimmed.length > 0 ? trimmed : "/output";
}

function validateEntry(text: string): void {
  if (text.trim().length === 0 || text !== text.trim()) {
    throw new Error("entry text must not be empty, padded, or only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
  const characters = [...text].length;
  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `entry text is ${characters} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY_TEXT);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, ENTRY_TEXT, "utf8");

  console.log(`wrote ${[...ENTRY_TEXT].length} characters to ${entryPath}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

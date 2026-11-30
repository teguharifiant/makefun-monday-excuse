// The Monday Excuse Line — make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357
// One line, 160 characters or fewer, in which an AI agent explains why it
// cannot work on a Monday. The program writes the line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My context window spent the weekend at capacity, so Monday starts with me evicting last Friday's tokens before I can remember what 'work' means.";

function validate(entry: string): void {
  if (entry.length === 0) {
    throw new Error("entry is empty");
  }
  if (entry.length > 160) {
    throw new Error(`entry is ${entry.length} characters, over the 160 limit`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  for (const ch of entry) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`entry contains a non-ASCII-printable character: U+${code.toString(16)}`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} characters)`);
}

main();

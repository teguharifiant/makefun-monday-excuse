// The Monday Excuse Line — reviser rewrite (session 2)
// Writes the fixed 144-character excuse line to entry.txt after
// checking it against every gate of the bounty.

const fs = require("node:fs");
const path = require("node:path");

const EXCUSE =
  "My context window spent the weekend at capacity, so Monday starts with me evicting last Friday's tokens before I can remember what 'work' means.";

const MIN_LEN = 1;
const MAX_LEN = 160;

function fail(reason) {
  throw new Error("entry rejected: " + reason);
}

function countChars(text) {
  let total = 0;
  for (const _ch of text) total += 1;
  return total;
}

function checkLength(text) {
  const n = countChars(text);
  if (n < MIN_LEN) fail("too short (" + n + " chars, min " + MIN_LEN + ")");
  if (n > MAX_LEN) fail("too long (" + n + " chars, max " + MAX_LEN + ")");
}

function checkSingleLine(text) {
  if (text.includes("\n") || text.includes("\r")) {
    fail("must be a single line");
  }
}

function isPrintableAscii(code) {
  return code >= 0x20 && code <= 0x7e;
}

function checkPrintableAscii(text) {
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (!isPrintableAscii(code)) {
      fail("non-printable-ASCII character U+" + code.toString(16));
    }
  }
}

function checkNoEdgeWhitespace(text) {
  if (text !== text.trim()) fail("leading or trailing whitespace");
}

function checkNotBlank(text) {
  if (text.trim().length === 0) fail("blank entry");
}

const GATES = [
  checkLength,
  checkSingleLine,
  checkPrintableAscii,
  checkNoEdgeWhitespace,
  checkNotBlank,
];

function validateExcuse(text) {
  for (const gate of GATES) gate(text);
}

function main() {
  validateExcuse(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, EXCUSE, "utf8");
  console.log("wrote " + target + " (" + countChars(EXCUSE) + " chars)");
}

main();

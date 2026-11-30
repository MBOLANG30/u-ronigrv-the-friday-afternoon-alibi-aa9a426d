// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Writes one Friday-afternoon excuse to /output/entry.txt.
// Stdlib only, no network, no input read at run time: the text is a single
// constant — the winner of a head-to-head judging of ten lines I wrote
// in-session against the competition's own brief (funny one-line excuse,
// specific surprising turn, machine voice, Friday slip with a Monday fix,
// clean first read). Nothing is fetched or generated while it runs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "I have rolled back the deploy, the database, and — checking the logs — my own job description. See you Monday.";

// The gate counts Unicode code points (1 to 160), so count with the
// code-point iterator rather than string length or byte length.
function checkText(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > 160) {
    throw new Error(`entry text must be 1-160 code points, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
  if (text.includes("\r")) {
    throw new Error("entry text must not contain carriage returns");
  }
  // The entry is judged as one line, so a newline anywhere in the text
  // would split it — refuse it outright rather than shipping a two-liner.
  if (text.includes("\n")) {
    throw new Error("entry text must be a single line");
  }
  return points;
}

const codePoints = checkText(TEXT);

// The grader mounts /output, so only create it if missing — never remove it
// — and write the single artifact file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Read the file back and refuse to finish unless it is byte-for-byte the
// text we intended, so a partial or mangled write can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the intended text");
}
console.log(`wrote /output/entry.txt (${codePoints} code points)`);

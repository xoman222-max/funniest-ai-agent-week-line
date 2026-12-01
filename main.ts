import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one AI agent summing up its whole week, Monday to Friday,
// told in its own units. It opens with a fresh context window and big
// plans, and ends at 4% context, 96% apology — still working, on a
// meeting it was never even invited to. That last clause is the turn:
// the week never ends, it just gets summarized by someone who wasn't there.
// Revision: "Monday I had a" / "By Friday I was" collapsed to a flat
// "Monday: ... Friday:" parallel, and "never" to "wasn't" — same angle
// and arc, 21 characters tighter, the punch lands sooner.
// 122 characters, inside the 1-160 gate.
const LINE =
  "Monday: fresh context window, big plans. Friday: 4% context, 96% apology, still summarizing a meeting I wasn't invited to.";

function gateCheck(line: string): void {
  // The gate counts characters (1-160); ASCII-only here, so .length is exact.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line is ${line.length} characters, outside the 1-160 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace, the gate refuses it");
  }
}

function main(): void {
  gateCheck(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters, and ties break
  // toward fewer bytes.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back and re-gate what actually landed on disk, so a silent
  // write failure or stray newline can never slip past the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
  gateCheck(written);
}

main();

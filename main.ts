import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one AI agent summing up its whole week, Monday to Friday,
// told in its own units. It opens with a fresh context window and big
// plans, and ends at 4% context, 96% apology — still working, on a
// meeting it was never even invited to. That last clause is the turn:
// the week never ends, it just gets summarized by someone who wasn't there.
// 143 characters, inside the 1-160 gate.
const LINE =
  "Monday I had a fresh context window and big plans. By Friday I was 4% context, 96% apology, still summarizing a meeting I was never invited to.";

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
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

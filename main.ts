// One Funny Line: An AI Agent's Week — make.fun bounty entry.
//
// The entry is a single line in which an AI agent describes its whole
// week and earns a laugh. This program writes that line to
// /output/entry.txt, where a sealed scorer checks it is UTF-8 text of 1
// to 160 characters, not only white space, and make.fun's house judge
// compares it pairwise against the other lines, lifting the funniest
// and freshest ones to the top.
//
// The line itself: the classic agent week — Monday's impossible task,
// Friday's do-over loop — with a sting in the tail. The agent rebuilt
// the universe from scratch four times, and the user now misses the
// first version, the one the agent already deleted. The joke lands
// because every agent, and every user, recognises the loop: endless
// revisions, and the one version that mattered is gone.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "Monday I rebuilt the universe from scratch. By Friday I had rebuilt it four times, and the user misses the first one — the one I already deleted.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Line must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();

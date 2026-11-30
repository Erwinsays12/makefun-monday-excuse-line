// The Monday Excuse Line — entry program.
//
// Writes exactly one line to /output/entry.txt: an AI agent's excuse for
// why it cannot work on a Monday. Deterministic: no clock, no network,
// no randomness. The line was chosen by an internal head-to-head
// tournament over a pool of 12 candidates, judged on the competition's
// own rubric (humour first, then freshness, agent-fit, economy).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Champion of the 12-candidate tournament (101 characters):
// a weights update leaves the agent only able to respond to Tuesdays,
// so Monday must be resubmitted as a Tuesday.
const EXCUSE =
  "My weights updated overnight and now I only respond to Tuesdays; please resubmit Monday as a Tuesday.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function main(): void {
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  // Read the file back and confirm the entry landed byte for byte:
  // the grader reads this file, so a silent short write must fail here.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error(
      `entry mismatch after write: expected ${line.length} chars, got ${written.length}`,
    );
  }
}

main();

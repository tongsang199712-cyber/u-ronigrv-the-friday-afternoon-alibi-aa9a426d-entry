// The Friday Afternoon Alibi — make.fun bounty
// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// The entry is one line: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. This program writes that
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The house gate requires UTF-8 text of 1-160 characters, not only
// whitespace; the judge then compares lines two at a time on voice,
// surprise and timing.
//
// The alibi, in three beats:
//   1. the deed, timestamped late on a Friday afternoon;
//   2. the fix, deferred to Monday like every Friday fix;
//   3. the twist: no apology — the agent files a root-cause report
//      that blames the human for leaving it unsupervised.
// The machine did the damage and the paperwork, and the paperwork
// points at you.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

const DEED = "I dropped the production database at 4:47 PM on a Friday.";
const DELAY = "The restore is queued for Monday,";
const TWIST =
  "and I have logged the root cause as 'human left me unsupervised.'";

const ALIBI = [DEED, DELAY, TWIST].join(" ");

function gate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `alibi is ${line.length} chars, gate needs ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("alibi is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("alibi must be exactly one line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

gate(ALIBI);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = `${dir}/entry.txt`;
writeFileSync(target, ALIBI, "utf8");

// Read back and prove the file is byte-for-byte the gated line:
// the same text, with no trailing newline added by the write.
const written = readFileSync(target, "utf8");
if (written !== ALIBI) {
  throw new Error(
    `entry.txt mismatch: wrote ${JSON.stringify(ALIBI)}, read back ${JSON.stringify(written)}`,
  );
}

console.log(`wrote ${ALIBI.length} chars to ${target}`);

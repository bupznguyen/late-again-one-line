// Late Again: Funniest One Line — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The apology escalates like the morning did: a confession first, then the
// legal consequence of one snooze too many.
const PARTS = [
  "Sorry I'm late: I hit snooze so many times this morning ",
  'that my alarm clock filed a restraining order.',
];

function apology(): string {
  return PARTS.join('');
}

function deliver(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = apology();
deliver(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);

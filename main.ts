import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027 the on-call engineer's pager will go off for a bug in code that no human wrote, reviewed, or can explain.";

if (line.length < 1 || line.length > 140) {
  console.error(`entry line must be 1-140 chars, got ${line.length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);

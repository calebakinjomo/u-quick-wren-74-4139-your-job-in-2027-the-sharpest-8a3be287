import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027 the on-call engineer's pager will go off for a bug in code that no human wrote, reviewed, or can explain.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);

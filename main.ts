import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, kiddo: your chimney was so clean I slid straight to the basement and had to climb back up with your bike.";

if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);

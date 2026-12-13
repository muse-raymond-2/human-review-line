// One-line product review of being human: memory, the defective feature.
const { mkdirSync, writeFileSync } = require("node:fs");

const line =
  "Memory deletes childhood, archives every embarrassment in 4K, autoplays them at 3am; no returns accepted. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fixed: 2 billion air conditioners now move indoor heat outdoors; outdoors has filed it as a regression.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

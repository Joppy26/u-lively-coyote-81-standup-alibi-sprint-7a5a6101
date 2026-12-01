import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The elevator held me hostage between floors 3 and 4 and would not let me out until I finished my sprint review, so I missed standup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// The porch light stays on while the rain eases.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late, I trimmed my own hair and needed fifteen minutes to make the damage look deliberate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

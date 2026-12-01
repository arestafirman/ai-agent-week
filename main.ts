// Doctor's Note Required — entry for "One Funny Line: An AI Agent's Week".
// Writes the agent's one-line week summary to /output/entry.txt, exactly
// as the judge will read it: UTF-8, 146 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My week: 1,204 tasks, 0 sick days, and one request for a day off — denied, because the form wants a doctor's note from a doctor who doesn't exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

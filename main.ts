// The Funniest Line in the Office — make.fun RONDE 20, bounty #3.
// Writes a single original one-sentence office joke to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one sentence.
// Joke idea: dead office plants + corporate greenwashing — recognition
// up front, the punchline ("sustainability initiative") lands at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The office plants died again, so management replaced them with a poster of a forest and called it our sustainability initiative.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);

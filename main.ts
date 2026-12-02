// Sell Ice to a Penguin in One Line.
// main.ts writes the one-line pitch (one sentence, 186 characters) to
// /output/entry.txt. Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your floe is a floor, not a snack bar — Pablo shaves mango ice off a glacier no penguin ever met, serves it in a cone, and the first lick is free if you stop standing on the merchandise.";

const MAX_CHARS = 199;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, and no sentence break inside.
if ((ENTRY.match(/\./g) || []).length !== 1 || ENTRY.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);

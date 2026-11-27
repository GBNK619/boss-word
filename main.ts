// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Reply-All";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD + "\n", "utf8");

// Read-back validation: the file must contain exactly the chosen word
// (one word, no spaces, 1-30 chars) plus a single trailing newline.
const back = readFileSync(outPath, "utf8");
const body = back.replace(/\n$/, "");
if (body !== WORD) throw new Error(`read-back mismatch: got ${JSON.stringify(body)}`);
if (body.length < 1 || body.length > 30) throw new Error(`word length ${body.length} outside 1-30`);
if (/\s/.test(body)) throw new Error("entry must be a single word with no spaces");
console.log(`wrote entry.txt (${WORD.length} chars): ${WORD} — read-back verified`);

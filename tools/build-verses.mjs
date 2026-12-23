// Writes verses.js: the words of every verse the game points to. Run it after editing questions or themes.
//   node tools/build-verses.mjs
import "../test/load.js";
import "../themes.js";
import { readFileSync, writeFileSync } from "node:fs";
import { read } from "./bible.mjs";

const refs = new Set([...globalThis.LF.questions.flatMap((q) => q.answers.map((a) => a.ref)), ...globalThis.LF_THEMES.map((t) => t.verse)]);
const verses = {};
for (const ref of refs) {
  const text = read(ref);
  if (text) verses[ref] = text; else console.log(`Missing: ${ref}`);
}
writeFileSync(new URL("../verses.js", import.meta.url), `// Made by tools/build-verses.mjs. King James Version, 1769 text.\nglobalThis.LF_VERSES = ${JSON.stringify(verses, null, 0).replaceAll('","', '",\n"')};\n// Answers that newer Bibles name in this verse and the King James words differently. From tools/reworded.json.\nglobalThis.LF_REWORDED = new Set(${readFileSync(new URL("reworded.json", import.meta.url), "utf8").trim()});\n`);
console.log(`Wrote ${Object.keys(verses).length} verses.`);

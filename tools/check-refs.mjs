// Looks up every reference in the King James Version and lists answers whose name is not in the verse.
// A listed answer is something to read, not always a mistake.
//   node tools/check-refs.mjs            every question
//   node tools/check-refs.mjs 5 6 7      only questions-5.js, questions-6.js and questions-7.js
import "../test/load.js";
import { readFileSync } from "node:fs";
import { read } from "./bible.mjs";

const files = process.argv.slice(2).map((n) => readFileSync(new URL(`../questions-${n}.js`, import.meta.url), "utf8")).join("");
let checked = 0, unread = 0;
for (const q of globalThis.LF.questions.filter((x) => !files || files.includes(`id: "${x.id}"`))) {
  for (const a of q.answers) {
    const text = read(a.ref);
    if (!text) { unread++; console.log(`NO VERSE  ${q.id} | ${a.name} | ${a.ref}`); continue; }
    checked++;
    const plain = ` ${text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ")} `;
    if (!a.spellings.some((s) => plain.includes(` ${s} `))) console.log(`READ  ${q.id} | ${a.name} | ${a.ref} | ${text.slice(0, 170)}`);
  }
}
console.log(`Checked ${checked} references, ${unread} could not be read.`);

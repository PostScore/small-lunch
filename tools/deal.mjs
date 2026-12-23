// Deals every question into days of seven and writes order.js. Only for starting the whole order again: it changes
// what comes up on every day, so raise MIX in game.js afterwards.
//   node tools/deal.mjs 8807        any number; each gives a different order
import "../test/load.js";
import { writeFileSync } from "node:fs";

const { questions, shuffled } = globalThis.LF;
const seed = Number(process.argv[2]);
if (!Number.isInteger(seed)) throw new Error("Give it a whole number, such as: node tools/deal.mjs 8807");
/** How easily answers come to mind: plenty of well-known ones, and not a question marked as hard. @param {LFQuestion} q */
const ease = (q) => {
  const known = q.answers.filter((a) => a.tier <= 2).length;
  return Math.min(known, 12) + (6 * known) / q.answers.length - (/hard one/.test(q.hint ?? "") ? 8 : 0);
};
/** How alike two questions feel on the same day. @param {LFQuestion} a @param {LFQuestion} b */
const alike = (a, b) => (a.themes.split(",")[0] === b.themes.split(",")[0] ? 3 : 0) + (a.kind === b.kind ? 1 : 0);

/**
 * Deals questions into days of seven. Each day takes one from every level, from easiest to hardest, so it
 * opens gently and the two fish are the hard ones, and picks questions that are unlike the rest of the day.
 * @param {LFQuestion[]} list @param {number} seed
 */
function deal(list, seed) {
  const days = list.length / 7;
  const byEase = [...list].sort((a, b) => ease(b) - ease(a) || (a.id < b.id ? -1 : 1));
  /** @type {LFQuestion[][]} */
  const dealt = Array.from({ length: days }, () => []);
  for (let level = 0; level < 7; level++) {
    const left = shuffled(byEase.slice(level * days, (level + 1) * days), seed * 7 + level);
    // Take turns going first, so the same days are not always left with whatever remains.
    for (const day of shuffled(dealt, seed * 7 + level + 500)) {
      const clash = left.map((q) => day.reduce((sum, other) => sum + alike(q, other), 0));
      day.push(...left.splice(clash.indexOf(Math.min(...clash)), 1));
    }
  }
  return dealt;
}


const half = Math.floor(questions.length / 14) * 7, mixed = shuffled(questions, seed);
const days = [...deal(mixed.slice(0, half), 1), ...deal(mixed.slice(half), 2)];
writeFileSync(new URL("../order.js", import.meta.url), `// Which questions come up on which day: one line a day, easiest first, the two fish last. Made by tools/deal.mjs.
// Keep the lines that people have already played. A question added later goes on a new line of seven at the end.
globalThis.LF_ORDER = \`
${days.map((day) => day.map((q) => q.id).join(" ")).join("\n")}\`;
`);
console.log(`Dealt ${questions.length} questions into ${days.length} days.`);

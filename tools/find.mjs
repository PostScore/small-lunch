// Searches the King James Version for words or a pattern.
//   node tools/find.mjs "sparrow|swallow"        verses that match
//   node tools/find.mjs --in "Luke 15" "."       only one book or chapter
//   node tools/find.mjs --count "locusts?"       how many, by book
import { bookNames, chapters, saved } from "./bible.mjs";

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i < 0 ? false : args.splice(i, 1).length > 0; };
const count = flag("--count");
const at = args.indexOf("--in");
const where = at < 0 ? "" : args.splice(at, 2)[1];
const wanted = args[0] === "." ? /./ : new RegExp(`(?<![A-Za-z])(?:${args[0]})(?![A-Za-z])`, "i");
const totals = {};
let shown = 0;
for (const book of bookNames) {
  for (let c = 1; c <= chapters[book]; c++) {
    if (where && where !== book && where !== `${book} ${c}`) continue;
    for (const v of saved(book, c)) {
      const text = v.text.trim().replace(/\s+/g, " ");
      if (!wanted.test(text)) continue;
      totals[book] = (totals[book] ?? 0) + 1;
      if (!count && ++shown <= 400) console.log(`${book} ${c}:${v.verse} | ${text}`);
    }
  }
}
if (count) console.log(totals); else if (shown > 400) console.log(`...and ${shown - 400} more. Narrow it down.`);

// Reads the King James Version from the "kjv" package (1769 text), so nothing here needs the internet.
import { createRequire } from "node:module";

const verses = createRequire(import.meta.url)("kjv/json/verses-1769.json");
// This game says Psalm and Song of Solomon where the package says Psalms and Solomon's Song.
const theirs = (book) => ({ Psalm: "Psalms", "Song of Solomon": "Solomon's Song" })[book] ?? book;
const ours = (book) => ({ Psalms: "Psalm", "Solomon's Song": "Song of Solomon" })[book] ?? book;
/** Leaves out the marks for new paragraphs and for words the translators added. */
const plain = (text) => text.replace(/^#\s*/, "").replace(/[[\]]/g, "").replace(/\s+/g, " ").trim();

/** How many chapters each book has, in Bible order. */
export const chapters = {};
for (const key of Object.keys(verses)) {
  const [, book, chapter] = key.match(/^(.+) (\d+):\d+$/);
  chapters[ours(book)] = Math.max(chapters[ours(book)] ?? 0, Number(chapter));
}
export const bookNames = Object.keys(chapters);

/** The words of "John 6:9" or "John 6:9-11", or "" when there is no such verse. */
export function read(ref) {
  const [, book, chapter, from, to = from] = ref.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/) ?? [];
  const found = [];
  for (let verse = Number(from); verse <= Number(to); verse++) found.push(verses[`${theirs(book)} ${chapter}:${verse}`]);
  return found.length && found.every(Boolean) ? found.map(plain).join(" ") : "";
}

/** A whole chapter, as a list of { verse, text }. */
export function saved(book, chapter) {
  const list = [];
  for (let verse = 1, text; (text = read(`${book} ${chapter}:${verse}`)); verse++) list.push({ verse, text });
  return list;
}

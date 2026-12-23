// Loads the question bank and the rules, in the order the pages do.
const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const root = join(__dirname, "..");
const number = (name) => Number(name.match(/\d+/)?.[0] ?? 1);
for (const file of readdirSync(root).filter((f) => /^questions(-\d+)?\.js$/.test(f)).sort((a, b) => number(a) - number(b))) require(join(root, file));
require("../order.js");
require("../names.js");
require("../game.js");
require("../words.js");
module.exports = globalThis.LF;

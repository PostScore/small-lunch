const { test } = require("node:test");
const assert = require("node:assert/strict");
const G = require("./load.js");
require("../daily.js");
require("../verses.js");
const D = globalThis.LF_DAILY;
const verse = (ref) => globalThis.LF_VERSES[ref] ?? "";
const q = (id) => G.questions.find((x) => x.id === id);
const pick = (id, name) => q(id).answers.find((a) => a.name === name);
const marked = (id, name) => { const at = D.find(verse(pick(id, name).ref), pick(id, name)); return at && verse(pick(id, name).ref).slice(...at); };

test("saves from the first version still open, and damaged ones cannot break a day", () => {
  const mix = G.MIX;
  const old = { day: 3, mix, results: [{ name: "Peter", ref: "Matthew 10:2", tier: 1, people: 80 }, null] };
  assert.deepEqual(D.openDay(old, 3), { day: 3, results: old.results, left: null });
  assert.deepEqual(D.openDay({ ...old, mix: undefined }, 3).results, [], "answers to questions that have since moved to another day");
  assert.deepEqual(D.openDay(old, 4), { day: 4, results: [], left: null }, "yesterday's answers are not today's");
  assert.deepEqual(D.openDay(null, 4).results, []);
  assert.deepEqual(D.openDay({ day: 4, mix, results: "x" }, 4).results, []);
  assert.deepEqual(D.openDay({ day: 4, mix, results: [{ name: 5 }, { name: "A", people: "many" }], left: { names: "x" } }, 4), { day: 4, results: [null, null], left: null });
  assert.equal(D.openDay({ day: 4, mix, results: Array(12).fill(null) }, 4).results.length, 7);
});

test("a day finished after midnight, or in an old tab, never sets the streak back", () => {
  assert.deepEqual(D.keepStreak({ day: 9, count: 4 }, 10), { day: 10, count: 5 });
  const later = { day: 11, count: 6 };
  assert.equal(D.keepStreak(later, 10), later);
  assert.equal(D.keepStreak(later, 11), later);
});

test("the streak shown is the one that is still alive", () => {
  assert.equal(D.streakNow(null, 5), 0);
  assert.equal(D.streakNow({ day: 5, count: 3 }, 5), 3);
  assert.equal(D.streakNow({ day: 4, count: 3 }, 5), 3, "today is still to play");
  assert.equal(D.streakNow({ day: 3, count: 3 }, 5), 3, "yesterday was the day of rest");
  assert.equal(D.streakNow({ day: 3, count: 3, rested: 1 }, 5), 0, "one rest a week");
  assert.equal(D.streakNow({ day: 1, count: 3 }, 9), 0);
});

test("Your table adds up the days played", () => {
  assert.deepEqual(D.table(null, null), { played: 0, fed: 0, baskets: 0, best: null });
  const days = { 1: { fed: 2000, baskets: 3 }, 2: { fed: 3100, baskets: 0 }, 5: { fed: 900, baskets: 12 } };
  assert.deepEqual(D.table(days, { day: 5, count: 1 }), { played: 3, fed: 6000, baskets: 15, best: { day: 2, fed: 3100, baskets: 0 } });
  assert.equal(D.table({ 5: { fed: 900 } }, { day: 5, count: 4 }).played, 4, "days played before totals were kept still count as days");
});

test("the leftovers come from the question with the most answers and fill twelve baskets at most", () => {
  for (let day = 1; day <= G.questions.length / 7; day++) {
    const seven = G.questionsFor(day);
    assert.equal(D.leftovers(seven).answers.length, Math.max(...seven.map((x) => x.answers.length)));
  }
  assert.equal(D.baskets(null), 0);
  assert.equal(D.baskets({ names: ["a", "b"] }), 2);
  assert.equal(D.baskets({ names: Array(20).fill("a") }), 12);
});

test("names are remembered once, and leftovers do not change what was said last time", () => {
  let met = D.remember(null, "apostles", "Peter", true);
  met = D.remember(met, "apostles", "Andrew", false);
  met = D.remember(met, "apostles", "Andrew", false);
  assert.deepEqual(met, { apostles: { last: "Peter", names: ["Peter", "Andrew"] } });
  assert.equal(D.lastTime(met, q("apostles")).name, "Peter");
  assert.equal(D.lastTime(met, q("plagues")), null);
  assert.equal(D.lastTime({ apostles: { last: "Someone removed", names: [] } }, q("apostles")), null);
});

test("collected lists have the right number of places", () => {
  const sizes = { apostles: 12, "jacob-sons": 12, "minor-prophets": 12, fruit: 9, churches: 7, plagues: 10, armor: 6, "i-am": 7, "cross-sayings": 7, deacons: 7, refuge: 6, law: 5 };
  const sets = D.collections({ apostles: { last: "", names: ["Thaddaeus", "Peter", "Nobody"] } });
  assert.deepEqual(Object.fromEntries(sets.map((s) => [s.id, s.size])), sizes);
  assert.deepEqual(sets[0].found, ["Peter", "Thaddaeus"]);
});

test("an answer is found in its verse", () => {
  assert.equal(marked("apostles", "Thaddaeus"), "Thaddaeus");
  assert.equal(marked("apostles", "Peter"), "Peter", "his main name before his other ones");
  assert.equal(marked("apostles", "James, son of Alphaeus"), "James");
  assert.equal(marked("fruit", "Gentleness"), "gentleness");
  assert.equal(marked("jacob-family", "Esau"), "Esau's");
  assert.equal(marked("luke-people", "Noah"), "Noe", "an older spelling is marked too");
  assert.equal(D.find("In the beginning", pick("apostles", "Peter")), null);
  assert.equal(D.find("", pick("apostles", "Peter")), null);
});

test("the name worth remembering is rare, new to the player and in its verse", () => {
  for (let day = 1; day <= G.questions.length / 7; day++) {
    const seven = G.questionsFor(day);
    const first = D.worth(seven, [], day, verse);
    assert.ok(first.answer.tier >= 4, `day ${day}`);
    const inVerse = seven.some((x) => x.answers.some((a) => a.tier >= 4 && a.name.length <= 30 && D.find(verse(a.ref), a)));
    if (inVerse) assert.ok(D.find(verse(first.answer.ref), first.answer), `day ${day}: ${first.answer.name}`);
    assert.notEqual(D.worth(seven, [first.answer.name], day, verse).answer.name, first.answer.name);
    assert.ok(D.worth(seven, [], day), "works before the verses have loaded");
  }
});

test("practice goes through a whole theme before anything repeats", () => {
  const all = D.inTheme("christmas");
  assert.ok(all.length > 2 && all.every((x) => x.themes.split(",").includes("christmas")));
  assert.equal(D.inTheme("").length, G.questions.length);
  for (let seed = 0; seed < 40; seed++) {
    const deck = D.deck("christmas", seed, all[0].id);
    assert.equal(new Set(deck.map((x) => x.id)).size, all.length);
    assert.notEqual(deck[0].id, all[0].id);
  }
});

test("dates and the wait until midnight", () => {
  const now = new Date(2027, 0, 1, 18, 30);
  assert.equal(D.dateOf(1, now).toDateString(), new Date(2026, 11, 22).toDateString());
  assert.equal(D.dateOf(G.dayNumber(now), now).toDateString(), now.toDateString());
  assert.equal(D.untilNext(now), "5 hours and 30 minutes");
  assert.equal(D.untilNext(new Date(2027, 0, 1, 22, 59)), "1 hour and 1 minute");
  assert.equal(D.untilNext(new Date(2027, 0, 1, 23, 59, 50)), "1 minute");
});

test("sharing gives nothing away", () => {
  const results = [{ name: "Thaddaeus", ref: "", tier: 5, people: 800 }, null, null, null, null, null, null];
  const text = D.shareText(1, results, 5, "https://example.com/");
  assert.match(text, /I fed 800 of 5,000/);
  assert.match(text, /5 of 12 baskets/);
  assert.match(text, /https:\/\/example\.com\/$/);
  assert.doesNotMatch(text, /Thaddaeus/);
  assert.doesNotMatch(D.shareText(1, results, 0, ""), /basket/);
});

test("turned-down answers are kept once and copy as plain text", () => {
  const one = { id: "apostles", prompt: "Name one of the twelve apostles", typed: "Paul" };
  let list = D.keepThought(null, one);
  list = D.keepThought(list, { ...one, typed: " paul" });
  list = D.keepThought(list, { ...one, id: "fruit", prompt: "Name a fruit of the Spirit", typed: "Hope" });
  assert.equal(list.length, 2);
  assert.equal(D.thoughtText(list), "Small Lunch: answers I think are right\n\nName one of the twelve apostles [apostles]\n- Paul\n\nName a fruit of the Spirit [fruit]\n- Hope");
});

test("a day saved ahead of today, by a clock that was wrong, does not freeze the streak", () => {
  const D = globalThis.LF_DAILY;
  assert.deepEqual(D.keepStreak({ day: 400, count: 6 }, 10), { day: 10, count: 6 });
  assert.deepEqual(D.keepStreak({ day: 11, count: 6 }, 10), { day: 11, count: 6 });
});

const { test } = require("node:test");
const assert = require("node:assert/strict");
require("./load.js");
const G = globalThis.LF;
const q = (id) => G.questions.find((x) => x.id === id);
const named = (id, typed) => G.match(q(id), typed)?.name ?? null;

test("seven of the rarest answers feed exactly 5,000", () => {
  const results = Array.from({ length: 7 }, (_, slot) => ({ name: "", ref: "", tier: 5, people: G.peopleFed(slot, 5) }));
  assert.equal(G.summary(results).fed, 5000);
});

test("every question is well formed and can reach the top score", () => {
  assert.equal(G.questions.length % 7, 0);
  assert.equal(new Set(G.questions.map((x) => x.id)).size, G.questions.length);
  for (const question of G.questions) {
    const owner = new Map();
    assert.ok(question.answers.some((a) => a.tier === 5), `${question.id} has no rarest answer`);
    assert.match(question.kind, /^(?:who|where|thing|book|phrase|who,thing)$/, question.id);
    assert.ok(question.themes, `${question.id} has no themes`);
    for (const a of question.answers) {
      assert.ok(a.tier >= 1 && a.tier <= 5, `${question.id}: ${a.name}`);
      assert.match(a.ref, /^(?:[1-3] )?[A-Z][a-z]+(?: of Solomon)? \d+:\d+$/, `${question.id}: ${a.name}`);
      for (const s of a.spellings) {
        assert.ok(!owner.has(s) || owner.get(s) === a.name, `${question.id}: "${s}" means two answers`);
        owner.set(s, a.name);
      }
      assert.equal(G.match(question, a.name)?.name, a.name);
    }
  }
});

test("spelling slips and other names are accepted", () => {
  assert.equal(named("apostles", "Thadeus"), "Thaddaeus");
  assert.equal(named("apostles", "  saint PETER "), "Peter");
  assert.equal(named("judah-kings", "Hezikiah"), "Hezekiah");
  assert.equal(named("raised", "Dorcas"), "Tabitha");
  assert.equal(named("christmas", "3 wise men"), "The wise men");
  assert.equal(named("letters", "First Peter"), "1 Peter");
  assert.equal(named("letters", "II Timothy"), "2 Timothy");
});

test("wrong answers are not mistaken for close ones", () => {
  assert.equal(named("apostles", "Judah"), null);
  assert.equal(named("apostles", "Paul"), null);
  assert.equal(named("letters", "4 John"), null);
  assert.equal(named("minor-prophets", "Hoshea"), null);
  assert.equal(named("fruit", ""), null);
});

test("days follow the player's calendar, and no question comes back soon", () => {
  assert.equal(G.dayNumber(new Date(2026, 11, 22, 0, 1)), 1);
  assert.equal(G.dayNumber(new Date(2026, 11, 22, 23, 59)), 1);
  assert.equal(G.dayNumber(new Date(2027, 0, 1)), 11);
  assert.equal(G.dayNumber(new Date(2027, 6, 1)), G.dayNumber(new Date(2027, 5, 30)) + 1);
  assert.equal(G.questionsFor(4).length, 7);
  const sets = G.questions.length / 7;
  const last = new Map();
  for (let day = 1; day <= sets * 4; day++) {
    for (const { id } of G.questionsFor(day)) {
      if (last.has(id)) assert.ok(day - last.get(id) >= Math.floor(sets / 2), `${id} came back after ${day - last.get(id)} days`);
      last.set(id, day);
    }
  }
  assert.equal(last.size, G.questions.length);
});

test("streaks grow, hold and reset", () => {
  assert.deepEqual(G.nextStreak(null, 3), { day: 3, count: 1 });
  assert.deepEqual(G.nextStreak({ day: 2, count: 4 }, 3), { day: 3, count: 5 });
  assert.deepEqual(G.nextStreak({ day: 3, count: 5 }, 3), { day: 3, count: 5 });
  assert.deepEqual(G.nextStreak({ day: 10, count: 9 }, 12), { day: 12, count: 10, rested: 11 });
  assert.deepEqual(G.nextStreak({ day: 12, count: 10, rested: 11 }, 14), { day: 14, count: 1 });
  assert.deepEqual(G.nextStreak({ day: 1, count: 9 }, 4), { day: 4, count: 1 });
});

test("results wording and sharing", () => {
  assert.equal(G.haul({ loaves: 5, fish: 1 }), "5 loaves and 1 fish");
  assert.equal(G.haul({ loaves: 1, fish: 0 }), "1 loaf");
  const results = [{ name: "Thaddaeus", ref: "", tier: 5, people: 800 }, null, null, null, null, null, null];
  const text = G.shareText(1, results, "");
  assert.match(text, /I fed 800 of 5,000/);
  assert.doesNotMatch(text, /Thaddaeus/);
});

test("singular or plural makes no difference, except between real names", () => {
  const plural = { ...q("noah-things"), answers: [{ name: "Living stones", tier: 1, ref: "1 Peter 2:5", spellings: ["living stones"] }, { name: "House", tier: 1, ref: "", spellings: ["house"] }] };
  assert.equal(G.match(plural, "living stone")?.name, "Living stones");
  assert.equal(G.match(plural, "houses")?.name, "House");
  assert.equal(named("jacob-sons", "Judas"), null);
  assert.equal(named("jacob-sons", "Judah"), "Judah");
});

test("another name is only borrowed from other questions when it can mean one thing", () => {
  assert.equal(named("noah-things", "blood"), null);
  assert.notEqual(named("noah-things", "holy spirit"), "Dove");
  assert.notEqual(named("christmas", "sheep"), "The shepherds");
  assert.equal(named("raised", "Dorcas"), "Tabitha");
});

test("leading words such as \"in the\" do not matter", () => {
  assert.equal(named("mountains", "on Mount Sinai"), "Sinai");
  assert.equal(named("ot-cities", "in Jericho"), "Jericho");
  assert.equal(named("jesus-towns", "at the zzxq"), null);
});

test("well-known other names count wherever the person or thing does", () => {
  for (const [typed, main] of [["Jesus Christ", "jesus"], ["Lord God", "god"], ["the Holy Ghost", "holy spirit"], ["Abram", "abraham"], ["a loaf of bread", "bread"], ["Absolom", "absalom"], ["Simon Peter", "peter"]]) {
    for (const question of G.questions) {
      const right = question.answers.find((a) => a.spellings[0] === main);
      if (right) assert.ok(G.match(question, typed), `${question.id} refuses "${typed}"`);
    }
  }
});

test("each day is a mix: every question once a round, easy to hard, and varied", () => {
  const days = Array.from({ length: G.questions.length / 7 }, (_, i) => G.questionsFor(i + 1));
  assert.equal(new Set(days.flat().map((x) => x.id)).size, G.questions.length, "order.js holds every question once");
  const known = (x) => x.answers.filter((a) => a.tier <= 2).length;
  const average = (slot) => days.reduce((sum, day) => sum + known(day[slot]), 0) / days.length;
  assert.ok(average(0) > average(3) && average(3) > average(6), "opens gently and ends with the hard ones");
  for (const day of days) assert.ok(new Set(day.map((x) => x.themes.split(",")[0])).size >= 4, day.map((x) => x.id).join());
  const firstVersion = new Set(G.questions.slice(0, 28).map((x) => x.id));
  assert.ok(!days.slice(0, 7).flat().some((x) => firstVersion.has(x.id)), "nothing from the first version in the first week");
});

test("the King James wording counts", () => {
  for (const [id, typed, name] of [
    ["fruit", "longsuffering", "Longsuffering"], ["fruit", "patience", "Longsuffering"], ["fruit", "temperance", "Temperance"], ["fruit", "self control", "Temperance"],
    ["animals", "unicorn", "Wild ox"], ["animals", "ass", "Donkey"], ["animals", "swine", "Pig"], ["birds", "cock", "Rooster"],
    ["a-time", "a time to sew", "Sew"], ["commandments", "thou shalt not kill", "Do not murder"], ["john-3-16", "whosoever", "Whosoever"], ["john-3-16", "believes", "Believeth"],
    ["clothing", "raiment", "Clothes"], ["lord-is-my", "The Lord is my shepherd", "Shepherd"],
  ]) assert.equal(named(id, typed), name, `${id}: ${typed}`);
  assert.equal(named("john-3-16", "and"), null, "not a word in the King James verse");
});

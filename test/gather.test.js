const { test } = require("node:test");
const assert = require("node:assert/strict");
require("./load.js");
require("../themes.js");
require("../gather.js");
const G = globalThis.LF, R = globalThis.LF_GATHER, NEVER = globalThis.LF_NOT_SUGGESTED;
const q = (id) => G.questions.find((x) => x.id === id);
const sum = (list) => list.reduce((a, b) => a + b, 0);
const T0 = 1_800_000_000_000;

// The first eight questions in the bank, so most of these do not depend on what any one question says.
const IDS = G.questions.slice(0, 8).map((x) => x.id);
const begin = (rounds = 3, extra = {}) => R.create({ church: "Test Church", questions: IDS.slice(0, rounds), seconds: 45, who: "everyone", ...extra }, T0);
const answers = (s, ...tiers) => R.currentQuestion(s).answers.filter((a) => !tiers.length || tiers.includes(a.tier));
const findAll = (s, side = 0) => answers(s).forEach((a) => R.add(s, a, { side }));
/** Presses "go on" until the phase arrives. */
const until = (s, phase) => { for (let i = 0; i < 60 && s.phase !== phase; i++) R.next(s, T0); assert.equal(s.phase, phase); };

// ---------------------------------------------------------------- Choosing questions

test("a passage can be typed the way people write it", () => {
  const read = (text) => R.readPassage(text)?.label ?? null;
  const cases = { "Luke 15": "Luke 15", ruth: "Ruth", "1 sam 16:7": "1 Samuel 16:7", "1Sam 16.7": "1 Samuel 16:7", "First Kings 18": "1 Kings 18", "John 6:1–14": "John 6:1-14",
    "Genesis 6-9": "Genesis 6-9", "the book of Jonah": "Jonah", "ps 23": "Psalm 23", "Mark 4:35-5:20": "Mark 4:35-5:20" };
  for (const [typed, label] of Object.entries(cases)) assert.equal(read(typed), label, typed);
  for (const no of ["", "forgiveness", "Grace 4", "15", "Luke fifteen"]) assert.equal(read(no), null, no);
});

test("suggestions are distinct, start easy, and never include a question we don't suggest", () => {
  const topics = ["", "Luke 15", "Ruth", "Genesis 6-9", "forgiveness", "nothing like this", ...globalThis.LF_THEMES.map((t) => t.key)];
  for (const topic of topics) for (const who of ["everyone", "kids", "well"]) for (const seed of [1, 2]) {
    const list = R.suggest({ topic, who, rounds: 5, seed }), where = `${topic} / ${who} / ${seed}: ${list}`;
    assert.equal(new Set(list).size, 5, where);
    assert.ok(R.isEasy(q(list[0])), `starts easy, ${where}`);
    assert.ok(!list.some((id) => NEVER.includes(id)), where);
    if (who === "kids") for (const id of list) assert.deepEqual(R.grownUp(q(id), "kids"), [], where);
  }
});

test("a chosen theme or passage brings questions about it", () => {
  const christmas = R.suggest({ topic: "christmas", rounds: 3 });
  assert.ok(christmas.every((id) => q(id).themes.split(",").includes("christmas")), String(christmas));
  const luke = R.suggest({ topic: "Luke 15", rounds: 3 });
  assert.ok(luke.some((id) => q(id).answers.some((a) => a.ref.startsWith("Luke 15:"))), String(luke));
});

test("with no topic, a service never opens on a single chapter", () => {
  for (let seed = 1; seed <= 40; seed++) {
    const [first] = R.suggest({ rounds: 3, seed });
    assert.doesNotMatch(q(first).prompt, /(?:[A-Z][a-z]+|Psalm) \d/, first);
  }
});

test("what the leader picked stays where they put it, even a hard one first", () => {
  const hard = G.questions.find((x) => !R.isEasy(x)).id;
  assert.equal(R.suggest({ rounds: 3, keep: [hard, null, null] })[0], hard);
  assert.equal(R.suggest({ rounds: 3, keep: [null, null, IDS[2]] })[2], IDS[2]);
});

test("swapping gives a different question, and an easy one in first place", () => {
  const list = R.suggest({ rounds: 3 });
  for (const at of [0, 1, 2]) {
    const id = R.swap(list, at, { avoid: list });
    assert.ok(!list.includes(id));
    if (at === 0) assert.ok(R.isEasy(q(id)));
  }
});

test("searching finds by word and passage, and points out questions to be careful with", () => {
  assert.equal(R.search("").length, G.questions.length);
  assert.ok(R.search("plagues").slice(0, 3).some((r) => r.question.id === "plagues"));
  assert.ok(R.search("Exodus 7-11").slice(0, 5).some((r) => r.question.id === "plagues"));
  assert.equal(R.search("qwertyuiop").length, 0);
  assert.equal(R.search("??").length, 0);
  for (const { question, note } of R.search("")) if (NEVER.includes(question.id)) assert.ok(note, question.id);
});

test("every topic has a verse to close with, and John 6:11 is not read twice", () => {
  for (const topic of ["", "Luke 15", "forgiveness", ...globalThis.LF_THEMES.map((t) => t.key)]) {
    const c = R.closingFor(topic, IDS.slice(0, 3));
    assert.ok(c.ref && c.bridge && c.ask, topic);
    assert.ok(!["John 6:11", "John 6:9-11"].includes(c.ref), topic);
  }
});

// ---------------------------------------------------------------- Targets and scoring

test("the hillside always splits into exactly 5,000", () => {
  for (let n = 1; n <= R.MOST_ROUNDS; n++) {
    assert.equal(sum(R.split(5000, n)), 5000);
    for (const sides of [null, ["A", "B"]]) {
      const s = begin(n, { sides });
      for (let i = 0; i < n; i++) { until(s, "question"); findAll(s, 0); if (sides) { s.rounds[i].found.push(...s.rounds[i].found.map((f) => ({ ...f, name: `${f.name} again`, side: 1 }))); } R.stop(s); R.next(s, T0); R.next(s, T0); }
      assert.equal(s.phase, "total");
      assert.equal(R.score(s).fed, 5000, `${n} rounds, sides ${sides}`);
    }
  }
});

test("every question's target can be reached, and longer rounds ask for at least as much", () => {
  for (const question of G.questions) for (const who of ["everyone", "kids", "well"]) {
    const most = sum(question.answers.map((a) => R.POINTS[a.tier]));
    let last = 0;
    for (const seconds of [30, 45, 75, 120]) {
      const target = R.target(question, seconds, who);
      assert.ok(Number.isInteger(target) && target >= last && target <= Math.max(3, most), `${question.id} ${who} ${seconds}: ${target} of ${most}`);
      last = target;
    }
    assert.ok(R.target(question, 45, who, 100) >= R.target(question, 45, who), `${question.id}: phones never lower it`);
  }
});

test("only phones that have answered raise the target, and only so far", () => {
  const joined = begin(2); R.next(joined, T0);
  const quiet = R.current(joined).target;
  assert.equal(quiet, R.target(R.currentQuestion(joined), 45, "everyone", 0));
  assert.equal(R.answered(joined), 0);
  // One device pretending to be hundreds of phones, all sending the same thing.
  const aimAfter = (phones) => { const s = begin(2); R.next(s, T0); const [a] = answers(s); for (let i = 0; i < phones; i++) R.add(s, a, { player: `phone-${i}` }); assert.equal(R.answered(s), phones); const before = R.current(s).target; R.next(s, T0); R.next(s, T0); assert.equal(R.current(s).target, before, "never moves during a question"); R.next(s, T0); R.next(s, T0); assert.equal(s.round, 1); return R.current(s).target; };
  assert.ok(aimAfter(20) >= aimAfter(0));
  assert.equal(aimAfter(500), aimAfter(40), "capped");
});

test("rarer answers feed more, and nothing is fed before the first answer", () => {
  const fedBy = (tier) => { const s = begin(); R.next(s, T0); R.add(s, answers(s, tier)[0]); return R.score(s).fed; };
  assert.equal(R.score(begin()).fed, 0);
  assert.ok(fedBy(1) > 0 && fedBy(5) > fedBy(3) && fedBy(3) > fedBy(1));
});

test("the same answer counts once, however it is spelled and whoever sends it", () => {
  const s = begin(); R.next(s, T0);
  const [a] = answers(s);
  assert.equal(R.add(s, a), "new");
  const fed = R.score(s).fed;
  assert.equal(R.add(s, a), "already");
  assert.equal(R.add(s, { ...a, name: a.name.toUpperCase() }), "already");
  assert.equal(R.add(s, a, { player: "phone-1" }), "again");
  assert.equal(R.add(s, a, { player: "phone-1" }), "already");
  assert.equal(R.add(s, a, { player: "phone-2" }), "again");
  assert.equal(R.score(s).fed, fed);
  assert.equal(R.stateOf(s, T0).found[0].count, 3);
});

test("undo takes back the leader's own last answer, not what phones have sent since", () => {
  const s = begin(); R.next(s, T0);
  const [a, b, c, d] = answers(s);
  R.add(s, a); R.add(s, b); R.add(s, c, { player: "phone-1" }); R.add(s, d, { player: "phone-2" });
  assert.equal(R.lastOwn(s).name, b.name);
  assert.equal(R.undo(s).name, b.name);
  assert.deepEqual(R.current(s).found.map((f) => f.name), [a.name, c.name, d.name]);
  // Said by the leader and by a phone: it stays up for the phone.
  R.add(s, a, { player: "phone-1" });
  assert.equal(R.undo(s).stays, true);
  assert.ok(R.current(s).found.some((f) => f.name === a.name));
  assert.equal(R.undo(s), null, "nothing left that was the leader's");
  assert.equal(R.current(s).found.length, 3);
});

test("an answer the leader takes down stays down for phones, until the leader puts it back", () => {
  const s = begin(); R.next(s, T0);
  const [a] = answers(s);
  R.add(s, a, { player: "phone-1" });
  assert.equal(R.undo(s, a.name).name, a.name);
  assert.equal(R.add(s, a, { player: "phone-2" }), "gone");
  const again = R.restore(R.save(s, T0));
  assert.equal(R.add(again, a, { player: "phone-3" }), "gone", "also after a reload");
  assert.equal(R.current(s).found.length, 0);
  assert.equal(R.add(s, a), "new");
  assert.equal(R.add(s, a, { player: "phone-2" }), "again");
});

test("undo takes back the last answer, or one by name", () => {
  const s = begin(); R.next(s, T0);
  assert.equal(R.undo(s), null);
  const [a, b] = answers(s);
  R.add(s, a); R.add(s, b);
  assert.equal(R.undo(s, a.name).name, a.name);
  assert.equal(R.undo(s, "not there"), null);
  assert.equal(R.undo(s).name, b.name);
  assert.equal(R.score(s).fed, 0);
});

test("an answer the leader allows goes up exactly as they confirmed it, at rarity 3", () => {
  const s = begin(); R.next(s, T0);
  assert.equal(R.addCustom(s, "   "), null);
  assert.equal(R.addCustom(s, "  Grandma's   donkey "), "new");
  const [found] = R.current(s).found;
  assert.deepEqual([found.name, found.tier, found.custom], ["Grandma's donkey", 3, true]);
  assert.equal(R.addCustom(s, "grandma's donkey"), "already");
  // One the game does know, by any of its names, counts as that answer and not as a second one.
  const rare = answers(s, 5)[0];
  R.addCustom(s, rare.name);
  assert.equal(R.current(s).found.at(-1).tier, 5);
  const known = G.questions.find((x) => x.answers.some((a) => a.spellings.length > 1));
  const one = known.answers.find((a) => a.spellings.length > 1), other = one.spellings.find((w) => w !== G.tidy(one.name));
  const t = R.create({ questions: [known.id] }, T0); R.next(t, T0);
  assert.equal(R.addCustom(t, other), "new");
  assert.deepEqual([R.current(t).found[0].name, R.current(t).found[0].custom], [one.name, undefined]);
  assert.equal(R.add(t, one), "already");
});

test("each side feeds its own half", () => {
  const s = begin(1, { sides: ["Balcony", ""] });
  assert.deepEqual(s.sides, ["Balcony", "Right side"]);
  R.next(s, T0);
  findAll(s, 0);
  assert.deepEqual(R.score(s).sides, [2500, 0]);
  R.undo(s);
  R.add(s, { name: "One for the right", tier: 1 }, { side: 1 });
  assert.ok(R.score(s).sides[1] > 0 && R.score(s).sides[1] < 2500);
  assert.equal(sum(R.stateOf(s, T0).sides.map((x) => x.fed)), R.score(s).fed);
});

test("answers after everyone has eaten fill baskets, twelve at most", () => {
  const s = begin(1); R.next(s, T0);
  const { target } = R.current(s);
  let points = 0, extra = 0;
  for (const a of answers(s)) { if (points >= target) extra++; points += R.POINTS[a.tier]; R.add(s, a); }
  assert.equal(R.score(s).baskets, Math.min(12, extra));
  for (let i = 0; i < 20; i++) R.addCustom(s, `Another ${"abcdefghijklmnopqrst"[i]}`);
  assert.equal(R.score(s).baskets, 12);
  assert.equal(R.score(s).fed, 5000);
});

test("it only says every answer was found when every answer was", () => {
  const s = begin(1); R.next(s, T0);
  const all = answers(s), common = all.filter((a) => a.tier === 1).at(-1);
  for (const a of all) if (a !== common) R.add(s, a);
  R.stop(s); R.next(s, T0);
  const nearly = R.stateOf(s, T0);
  assert.equal(nearly.allFound, false);
  assert.deepEqual(nearly.unsaid.map((u) => u.name), [common.name], "a well-known one nobody said is worth showing too");
  assert.doesNotMatch(R.line(s), /every one of them/);
  R.back(s); R.add(s, common); R.next(s, T0);
  assert.equal(R.stateOf(s, T0).allFound, true);
  assert.deepEqual(R.stateOf(s, T0).unsaid, []);
  assert.match(R.line(s), /every one of them/);
});

test("a closing reference never shows another reference's words", () => {
  const words = (ref, own, found) => { const { text, from, spare } = R.closingWords(ref, own, found); return [text, from, spare]; };
  assert.deepEqual(words("Psalm 23:1", null, "The game's words"), ["The game's words", "game", false]);
  assert.deepEqual(words("Romans 8:28", null, ""), ["", "", false], "no words, just the reference");
  const own = { for: "Romans 8:28", text: "Their own version" };
  assert.deepEqual(words("romans 8.28", own, ""), ["Their own version", "leader", false]);
  assert.deepEqual(words("Romans 8:28", own, "The game's words"), ["Their own version", "leader", false]);
  assert.deepEqual(words("Matthew 5:1-12", own, ""), ["", "", true], "kept, but not shown");
  assert.deepEqual(words("John 6:35", own, "The game's words"), ["The game's words", "game", true]);
  assert.deepEqual(words("A saying of ours", { for: "a saying of ours", text: "Hello" }), ["Hello", "leader", false]);
});

// ---------------------------------------------------------------- The clock and moving on

test("the clock waits, runs, pauses, adds time and stops", () => {
  const s = begin(); R.next(s, T0);
  assert.equal(R.left(s, T0 + 60_000), 45);
  R.start(s, T0);
  assert.equal(R.left(s, T0 + 5000), 40);
  R.pause(s, T0 + 5000);
  assert.equal(R.left(s, T0 + 50_000), 40);
  R.start(s, T0 + 50_000);
  R.more(s, T0 + 50_000);
  assert.equal(R.left(s, T0 + 50_000), 55);
  assert.equal(R.tick(s, T0 + 104_000), false);
  assert.equal(R.tick(s, T0 + 105_000), true);
  assert.equal(R.tick(s, T0 + 106_000), false);
  assert.equal(s.phase, "question");
  // The last few shouts can still go in, and more time starts it again.
  assert.equal(R.add(s, answers(s)[0]), "new");
  R.more(s, T0 + 110_000);
  assert.deepEqual([s.clock, R.left(s, T0 + 110_000)], ["running", 15]);
});

test("a computer clock that jumps back never adds time", () => {
  const s = begin(); R.next(s, T0); R.start(s, T0);
  assert.equal(R.left(s, T0 - 60_000), 45);
});

test("going on walks through every moment, and the first press while the clock runs only stops it", () => {
  const s = begin(2, { closing: { ref: "Ruth 1:16", ask: "Who has stuck by you?" } }), seen = [];
  for (let i = 0; i < 40; i++) { seen.push(s.phase === "question" ? s.clock : s.phase + (s.step || "")); if (!R.next(s, T0)) break; }
  const round = ["waiting", "running", "over", "reveal"];
  assert.deepEqual(seen, ["welcome", ...round, ...round, "total", "miracle", "miracle1", "miracle2", "miracle3", "closing", "closing1"]);
  const plain = begin(1, { miracle: false });
  until(plain, "total"); R.next(plain, T0);
  assert.equal(plain.phase, "closing");
  assert.equal(R.next(plain, T0), false);
});

test("the miracle gives time to read the verse, waits when asked, and never moves on behind a black screen", () => {
  const s = begin(1); until(s, "miracle");
  assert.ok(R.movesIn(s, 0) >= 25, "long enough to read slowly");
  assert.equal(R.movesIn(s, 1000), 0);
  s.black = true; assert.equal(R.movesIn(s, 1000), null); s.black = false;
  s.auto = false; assert.equal(R.movesIn(s, 1000), null); s.auto = true;
  R.next(s, T0); assert.ok(R.movesIn(s, 0) > 0);
  // Going back to read it again means the leader is going by hand.
  R.back(s); assert.equal(s.step, 0); assert.equal(R.movesIn(s, 1000), null);
  while (s.step < R.LAST_STAGE) R.next(s, T0);
  s.auto = true; assert.equal(R.movesIn(s, 1000), null, "the last line waits for the leader");
});

test("the end is the last closing screen, and going on from it changes nothing", () => {
  const plain = begin(1), asks = begin(1, { closing: { ref: "Ruth 1:16", ask: "Who has stuck by you?" } });
  until(plain, "closing"); until(asks, "closing");
  assert.deepEqual([R.atEnd(plain), R.atEnd(asks)], [true, false]);
  R.next(asks, T0); assert.equal(R.atEnd(asks), true);
  const before = JSON.stringify(asks);
  assert.equal(R.next(asks, T0), false);
  assert.equal(JSON.stringify(asks), before);
});

test("going back never loses an answer", () => {
  const s = begin(2);
  R.next(s, T0);
  assert.ok(R.back(s)); assert.equal(s.phase, "welcome");
  R.next(s, T0); R.next(s, T0); R.add(s, answers(s)[0]);
  assert.equal(R.back(s), false);
  R.next(s, T0); R.next(s, T0); assert.equal(s.phase, "reveal");
  assert.ok(R.back(s));
  R.add(s, answers(s)[1]);
  R.next(s, T0); R.next(s, T0); assert.equal(s.round, 1);
  assert.ok(R.back(s)); assert.equal(s.round, 0);
  assert.equal(R.current(s).found.length, 2);
  until(s, "closing");
  for (const phase of ["miracle", "miracle", "miracle", "miracle", "total", "reveal"]) { assert.ok(R.back(s)); assert.equal(s.phase, phase); }
});

test("skipping an unanswered question shares its people between the others", () => {
  const s = begin(3);
  R.next(s, T0); R.skip(s, IDS[7]);
  assert.deepEqual(s.rounds.map((r) => r.id), IDS.slice(1, 3));
  assert.deepEqual([s.phase, s.round], ["question", 0]);
  findAll(s); R.skip(s, IDS[7]);
  assert.equal(s.rounds.length, 2, "a question with answers still counts");
  findAll(s); R.skip(s, IDS[7]);
  assert.equal(s.phase, "total");
  assert.equal(R.score(s).fed, 5000);
  const only = begin(1); R.next(only, T0); R.skip(only, IDS[7]);
  assert.deepEqual([only.rounds.map((r) => r.id), only.phase], [[IDS[7]], "question"]);
});

test("finishing early keeps what was found, shares the hillside again and goes to the closing", () => {
  const s = begin(5);
  R.next(s, T0); R.start(s, T0); findAll(s); s.black = true;
  assert.ok(R.finish(s));
  assert.deepEqual([s.phase, s.rounds.length, s.black], ["closing", 1, false]);
  assert.equal(R.score(s).fed, 5000);
  assert.equal(R.back(s), false);
  const none = begin(3);
  assert.ok(R.finish(none));
  assert.equal(R.score(none).fed, 0);
  assert.equal(R.stateOf(none, T0).fed, 5000, "with the miracle on, everyone has still eaten by the closing");
});

// ---------------------------------------------------------------- Saving, and what the screen is told

test("a session survives a reload with its clock paused, and damaged ones are ignored", () => {
  const s = begin(); R.next(s, T0); R.start(s, T0); R.add(s, answers(s)[0], { player: "phone-1" });
  const again = R.restore(R.save(s, T0 + 15_000));
  assert.deepEqual([again.clock, R.left(again, T0 + 900_000)], ["paused", 30]);
  assert.deepEqual(again.rounds, s.rounds);
  assert.equal(R.score(again).fed, R.score(s).fed);
  const broken = [null, "", "{", {}, { ...again, v: 2 }, { ...again, round: 9 }, { ...again, phase: "party" }, { ...again, rounds: [{ id: "gone", target: 5, found: [] }] }, { ...again, rounds: [{ id: IDS[0], target: 5, found: [{ name: "x", tier: 9, by: [] }] }] }];
  for (const data of broken) assert.equal(R.restore(data), null, JSON.stringify(data)?.slice(0, 80));
});

test("a session needs a question, and keeps names and links tidy", () => {
  assert.throws(() => R.create({ questions: ["gone"] }, T0));
  const s = begin(1, { church: `  Long   ${"name ".repeat(40)}`, cause: { name: "", url: "javascript:alert(1)" } });
  assert.ok(s.church.length <= 80 && s.church.startsWith("Long name"));
  assert.equal(s.closing.cause.url, "");
  assert.equal(R.link("example.org/give"), "https://example.org/give");
  for (const bad of ["", "javascript:alert(1)", "data:text/html,x", "not a link"]) assert.equal(R.link(bad), "", bad);
});

test("the screen is told what it needs, and never anything private or still unsaid", () => {
  const s = begin(3, { sides: ["Left", "Right"], startsAt: T0 + 90_000 });
  assert.equal(R.stateOf(s, T0).startsIn, 90);
  R.next(s, T0); R.start(s, T0);
  const [a, ...rest] = answers(s);
  R.add(s, a, { player: "phone-secret", side: 1 });
  const asking = R.stateOf(s, T0 + 5000), text = JSON.stringify(asking);
  assert.ok(!text.includes("phone-secret"));
  assert.deepEqual(asking.unsaid, []);
  assert.deepEqual(asking.found, [{ name: a.name, tier: a.tier, count: 1, side: 1 }]);
  for (const other of rest) assert.ok(!text.includes(`"name":${JSON.stringify(other.name)}`), other.name);
  assert.deepEqual([asking.phase, asking.round, asking.rounds, asking.left, asking.running], ["question", 1, 3, 40, true]);
  R.stop(s); R.next(s, T0);
  const reveal = R.stateOf(s, T0);
  assert.ok(reveal.unsaid.length >= 1 && reveal.unsaid.length <= 3);
  assert.ok(reveal.unsaid.every((u) => u.ref && u.name !== a.name));
  assert.equal(reveal.phones, true);
  assert.equal(R.stateOf(s, T0, { phones: false }).phones, false);
  s.black = true;
  assert.equal(R.stateOf(s, T0).phase, "black");
});

test("small questions say how many places there are to fill, big ones do not", () => {
  const small = G.questions.find((x) => x.answers.length <= 14), big = G.questions.find((x) => x.answers.length > 14);
  const size = (id) => { const s = R.create({ questions: [id] }, T0); R.next(s, T0); return R.stateOf(s, T0).size; };
  assert.equal(size(small.id), small.answers.length);
  assert.equal(size(big.id), undefined);
});

test("words we would not put on a church screen are never read out as an answer nobody gave", () => {
  for (const question of G.questions) for (const who of ["everyone", "well"]) {
    const s = R.create({ questions: [question.id], who }, T0);
    until(s, "reveal");
    for (const u of R.stateOf(s, T0).unsaid) assert.ok(!R.grownUp(question, "kids").includes(u.name), `${question.id}: ${u.name}`);
  }
});

test("there is something plain to say at every moment", () => {
  const s = begin(2, { closing: { ref: "Ruth 1:16", ask: "Who has stuck by you?" }, sides: ["Left", "Right"] });
  for (let i = 0; i < 30; i++) {
    const line = R.line(s);
    assert.ok(line.length > 10 && line.length < 330, line);
    assert.doesNotMatch(line, /undefined|null|NaN|\u2014/, line);
    if (s.clock === "over" && s.phase === "question") R.add(s, answers(s)[0]);
    if (!R.next(s, T0)) break;
  }
});

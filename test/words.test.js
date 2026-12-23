const { test } = require("node:test");
const assert = require("node:assert/strict");
const G = require("./load.js");
const q = (id) => G.questions.find((x) => x.id === id);
const offered = (id, typed) => G.suggest(q(id), typed).map((s) => s.name);

test("tricky names are suggested from a rough spelling", () => {
  for (const [id, typed, name] of [
    ["daniel-people", "nebakan", "Nebuchadnezzar"], ["daniel-people", "abendigo", "Abednego"], ["david-story", "mefib", "Mephibosheth"],
    ["david-story", "batsheeb", "Bathsheba"], ["minor-prophets", "habbak", "Habakkuk"], ["minor-prophets", "zefan", "Zephaniah"],
    ["jesus-towns", "capurn", "Capernaum"], ["nt-women", "feebe", "Phoebe"], ["letters", "filem", "Philemon"],
  ]) assert.ok(offered(id, typed).includes(name), `${typed}: ${offered(id, typed)}`);
  assert.deepEqual(G.suggest(q("nt-women"), "dorcus")[0], { name: "Tabitha", also: "Dorcas" });
});

test("suggestions do not give the answer away", () => {
  assert.deepEqual(offered("apostles", "pe"), [], "waits for three letters");
  assert.ok(offered("apostles", "paul").includes("Paul"), "offers names that are wrong here");
  assert.deepEqual(offered("commandments", "murder"), [], "no help where the answer is a phrase");
  assert.ok(!offered("apostles", "bre").includes("Bread"), "people only, when a person is asked for");
});

test("replies are fair", () => {
  assert.equal(G.judge(q("daniel-people"), "nebakanezar").verdict, "maybe");
  assert.equal(G.judge(q("nt-women"), "safira").answer.name, "Sapphira");
  assert.deepEqual(G.judge(q("apostles"), "Paul"), { verdict: "known", name: "Paul" });
  assert.equal(G.judge(q("apostles"), "Judah").verdict, "known");
  assert.equal(G.judge(q("apostles"), "Pharaoh").name, "Pharaoh");
  assert.equal(G.judge(q("apostles"), "zzxq").verdict, "no");
});

test("an event in someone's own words is recognised, but always asked about", () => {
  const events = { ...q("ot-miracles"), answers: [
    { name: "Crossing the Jordan", tier: 2, ref: "Joshua 3:17", spellings: ["crossing the jordan", "jordan river stopped"] },
    { name: "The Red Sea parting", tier: 1, ref: "Exodus 14:21", spellings: ["the red sea parting", "parting the red sea"] }] };
  assert.deepEqual([G.judge(events, "when they crossed over the Jordan").verdict, G.judge(events, "when they crossed over the Jordan").answer?.name], ["maybe", "Crossing the Jordan"]);
  assert.equal(G.judge(events, "river").verdict === "yes", false);
  assert.equal(G.judge(events, "somebody ate lunch").verdict, "no");
});

test("a church never sees 666", () => {
  require("../themes.js");
  require("../gather.js");
  const { split } = globalThis.LF_GATHER;
  for (const total of [5000, 2500]) for (let rounds = 1; rounds <= 8; rounds++) {
    const shares = split(total, rounds);
    assert.equal(shares.reduce((a, b) => a + b, 0), total);
    assert.ok(shares.every((s) => s % 10 === 0));
  }
});

test("a wild guess is not told a right answer", () => {
  assert.equal(G.judge(q("birds"), "bluebird").verdict, "no");
  assert.equal(G.judge(q("instruments"), "piano").verdict, "no");
  assert.equal(G.judge(q("foods"), "pizza").verdict, "no");
  assert.equal(G.judge(q("mountains"), "everest").verdict, "no");
});

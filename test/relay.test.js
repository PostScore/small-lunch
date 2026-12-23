// Church mode with phones: the real server and the real relay.js, talking over the network on this computer.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const jsQR = require("jsqr");

let server, plainFetch;
const games = [];
const until = async (check, what = "that") => {
  for (let i = 0; i < 400; i++) { const value = check(); if (value) return value; await new Promise((r) => setTimeout(r, 10)); }
  assert.fail(`${what} never happened`);
};
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** Starts a server of its own for one test. */
async function start(options = {}) {
  const game = server.createGame({ church: true, address: () => "192.168.1.20", ...options });
  games.push(game);
  const port = await game.listen(0, "127.0.0.1");
  const origin = `http://127.0.0.1:${port}`;
  const post = (path, body, headers = {}) => plainFetch(`${origin}/api/rooms${path}`, { method: "POST", headers: { origin, "content-type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
  // Exactly the path given, where fetch would tidy it first.
  const raw = (path, headers = {}, method = "GET") => new Promise((done, fail) => {
    const req = http.request({ host: "127.0.0.1", port, path, method, headers: { host: `127.0.0.1:${port}`, ...headers } }, (res) => {
      const parts = [];
      res.on("data", (d) => parts.push(d)).on("end", () => done({ status: res.statusCode, headers: res.headers, body: Buffer.concat(parts) }));
    });
    req.on("error", fail).end();
  });
  // What a page on this server would see.
  globalThis.location = { protocol: "http:", origin };
  return { game, port, origin, post, raw };
}
/** Joins as a phone without relay.js, and keeps the raw stream. */
async function phone(origin, code, player) {
  const stop = new AbortController();
  const res = await plainFetch(`${origin}/api/rooms/${code}/watch${player ? `?p=${player}` : ""}`, { signal: stop.signal });
  const got = { status: res.status, text: "", ended: false, stop: () => stop.abort() };
  if (res.ok) (async () => { try { for await (const part of res.body) got.text += Buffer.from(part); } catch { /* stopped */ } got.ended = true; })();
  return got;
}
const state = (more = {}) => ({ v: 1, phase: "question", church: "Test", round: 1, rounds: 3, questionId: "apostles", prompt: "Name one of the twelve apostles", seconds: 30, left: 30, running: true, fed: 0, found: [], sides: null, ...more });

before(async () => {
  server = await import("../tools/server.mjs");
  plainFetch = globalThis.fetch;
  // Browsers say which site a page came from; Node does not unless told.
  globalThis.fetch = (url, options = {}) => plainFetch(url, options.method === "POST" ? { ...options, headers: { ...options.headers, origin: globalThis.location.origin } } : options);
  require("../page.js");
  require("../vendor/qrcode.js");
  globalThis.qrcode = require("../vendor/qrcode.js");
  require("../relay.js");
});
after(async () => {
  globalThis.fetch = plainFetch;
  for (const game of games) await game.close();
});

test("a whole game: leader, phones, a big screen, and goodbye", async () => {
  const { origin } = await start();
  globalThis.LF_PAGE.store.set("room", null);
  const answers = [], counts = [];
  assert.equal(await globalThis.LF_RELAY.available(), true);
  const leader = await globalThis.LF_RELAY.host({ onAnswer: (a) => answers.push(a), onCount: (n) => counts.push(n) });
  assert.match(leader.code, /^[BDHJKMNPRTVXZ]{4}$/);
  assert.equal(leader.url, `http://192.168.1.20:${new URL(origin).port}/join?room=${leader.code}`);
  assert.match(leader.qr, /^<svg /);

  const seen = [[], [], [], []], over = [];
  const people = [0, 1, 2].map((i) => globalThis.LF_RELAY.watch(leader.code.toLowerCase(), { player: `player-${i}000`, onState: (s) => seen[i].push(s), onTrouble: (m, why) => over.push(why) }));
  const screen = globalThis.LF_RELAY.watch(leader.code, { onState: (s) => seen[3].push(s) });
  await until(() => counts.at(-1) === 3, "counting three phones and not the screen");

  leader.push(state());
  await until(() => seen.every((s) => s.at(-1)?.questionId === "apostles"), "everyone seeing the question");
  assert.equal(await people[0].answer({ round: 1, text: "Peter", side: 0 }), true);
  assert.equal(await people[0].answer({ round: 1, text: "Peter", side: 0 }), true);
  assert.equal(await people[1].answer({ round: 1, text: "Peter" }), true);
  await until(() => answers.length === 2, "two answers");
  assert.deepEqual(answers, [{ player: "player-0000", round: 1, text: "Peter", side: 0 }, { player: "player-1000", round: 1, text: "Peter", side: null }]);

  people[2].close();
  await until(() => counts.at(-1) === 2, "one phone leaving");
  await leader.close();
  await until(() => over.filter((why) => why === "closed").length === 2, "both phones hearing it is over");
  screen.close();
  assert.equal((await phone(origin, leader.code, "player-9999")).status, 404);
});

test("only the leader's key can show things or hear answers", async () => {
  const { origin, post } = await start();
  const { code, key } = await (await post("", {})).json();
  for (const wrong of ["", "nope", `${key}x`, key.toLowerCase()]) {
    assert.equal((await post(`/${code}/state`, state(), { "x-key": wrong })).status, 403);
    assert.equal((await post(`/${code}/close`, {}, { "x-key": wrong })).status, 403);
    assert.equal((await plainFetch(`${origin}/api/rooms/${code}/host`, { headers: { "x-key": wrong } })).status, 403);
  }
  const other = await (await post("", {})).json();
  assert.equal((await post(`/${code}/state`, state(), { "x-key": other.key })).status, 403, "another room's key");
  assert.equal((await post(`/${code}/state`, state(), { "x-key": key })).status, 200);
  // Nothing a phone receives says who sent an answer.
  const watcher = await phone(origin, code, "watcher-1");
  await phone(origin, code, "someone-1");
  await post(`/${code}/answer`, { player: "someone-1", round: 1, text: "Peter" });
  await pause(50);
  assert.doesNotMatch(watcher.text, /someone-1|event: answer/);
});

test("rooms can only be opened on this computer", async () => {
  const { post, raw } = await start({ sameComputer: () => false });
  assert.equal((await post("", {})).status, 403);
  // Someone who types only the address is taken to the joining page.
  assert.equal((await raw("/")).headers.location, "/join");
  assert.equal(server.same("192.168.1.20", "192.168.1.20"), true);
  assert.equal(server.same("::ffff:127.0.0.1", "::ffff:127.0.0.1"), true);
  assert.equal(server.same("192.168.1.31", "192.168.1.20"), false);
  assert.equal(server.same(undefined, undefined), false);
});

test("other websites are turned away", async () => {
  const { origin, port, post, raw } = await start();
  const { code } = await (await post("", {})).json();
  const answer = { player: "someone-1", round: 1, text: "Peter" };
  assert.equal((await post(`/${code}/answer`, answer, { origin: "https://example.com" })).status, 403);
  assert.equal((await post(`/${code}/answer`, answer, { origin: "null" })).status, 403);
  assert.equal((await plainFetch(`${origin}/api/rooms`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })).status, 403, "no origin");
  assert.equal((await post(`/${code}/answer`, answer, { "content-type": "text/plain" })).status, 415);
  assert.equal((await post(`/${code}/answer`, answer, { "content-type": "application/jsonp" })).status, 415);
  const cross = await raw(`/api/rooms/${code}/watch`, { origin: "https://example.com" });
  assert.equal(cross.status, 403);
  assert.equal(cross.headers["access-control-allow-origin"], undefined);
  assert.equal((await raw(`/api/rooms/${code}/watch`, { "sec-fetch-site": "cross-site" })).status, 403);
  // A stranger's name pointed at this computer.
  assert.equal((await raw("/", { host: `evil.example:${port}` })).status, 403);
  assert.equal((await raw("/api/rooms", { host: "not a host" })).status, 403);
  assert.equal((await raw("/", { host: `192.168.1.20:${port}` })).status, 200);
});

test("bad messages are refused and nothing breaks", async () => {
  const { origin, post, raw } = await start();
  const { code, key } = await (await post("", {})).json();
  const at = { "x-key": key };
  for (const bad of ["", "{", "[]", "null", "7", '"hi"', "\u0000"]) {
    assert.equal((await post(`/${code}/state`, bad, at)).status, 400, JSON.stringify(bad));
    assert.equal((await post(`/${code}/answer`, bad)).status, 400, JSON.stringify(bad));
  }
  await phone(origin, code, "someone-1");
  const good = { player: "someone-1", round: 1, text: "Peter", side: null };
  for (const bad of [{ text: "" }, { text: "   " }, { text: 7 }, { text: "x".repeat(61) }, { text: ["Peter"] }, { round: "1" }, { round: -1 }, { round: 1.5 }, { round: 1e9 }, { side: 2 }, { side: "left" }, { player: null }, { player: {} }]) {
    assert.equal((await post(`/${code}/answer`, { ...good, ...bad })).status, 400, JSON.stringify(bad));
  }
  assert.equal((await post(`/${code}/answer`, { ...good, player: "stranger-1" })).status, 409, "someone who never joined");
  assert.equal((await post(`/${code}/answer`, { ...good, text: "x".repeat(5000) })).status, 413);
  assert.equal((await post(`/${code}/state`, { found: "x".repeat(70_000) }, at)).status, 413);
  assert.equal((await post("/ZZZZ/answer", good)).status, 404);
  assert.equal((await phone(origin, "ZZZZ", "someone-1")).status, 404);
  for (const player of ["", "short", "x".repeat(41), "has space", "%0d%0aevent"]) assert.equal((await phone(origin, code, player || "%20")).status, 400, player);
  assert.equal((await raw(`/api/rooms/${code}/nothing`)).status, 404);
  assert.equal((await raw(`/api/rooms/${code}/state`, {}, "DELETE")).status, 404);
  assert.equal((await raw("/api/rooms", {}, "OPTIONS")).status, 404);
  assert.equal((await post(`/${code}/answer`, good)).status, 200, "still working");
});

test("garbage, half-sent messages and phones that stop listening do no harm", async () => {
  const net = require("node:net");
  const { game, port, origin, post } = await start({ limits: { heartbeat: 40 } });
  const { code, key } = await (await post("", {})).json();
  const at = { "x-key": key };
  const say = (text) => new Promise((done) => { const socket = net.connect(port, "127.0.0.1", () => socket.write(text)); socket.on("error", () => {}); setTimeout(() => { socket.destroy(); done(); }, 40); });
  await say("\u0000\u0001 nonsense\r\n\r\n");
  await say("GET http://[ HTTP/1.1\r\nHost: localhost\r\n\r\n");
  await say(`POST /api/rooms/${code}/state HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\nOrigin: ${origin}\r\nx-key: ${key}\r\nContent-Type: application/json\r\nContent-Length: 500\r\n\r\n{"v":`);
  // A phone that joins and never reads a word.
  const deaf = net.connect(port, "127.0.0.1");
  deaf.on("error", () => {});
  deaf.pause();
  deaf.write(`GET /api/rooms/${code}/watch?p=deaf-phone HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\n\r\n`);
  const listening = await phone(origin, code, "good-phone");
  await until(() => game.rooms.get(code).players.get("deaf-phone")?.stream, "the silent phone joining");
  const person = game.rooms.get(code).players.get("deaf-phone");
  for (let i = 0; i < 400 && person.stream; i++) await post(`/${code}/state`, state({ round: i % 90, padding: "x".repeat(60_000) }), at);
  await until(() => !person.stream, "the silent phone being let go");
  deaf.destroy();
  assert.equal(listening.ended, false);
  await post(`/${code}/state`, state({ prompt: "still going" }), at);
  await until(() => listening.text.includes("still going"), "the other phone carrying on");
});

test("a line break in an answer cannot fake another message", async () => {
  const { origin, post } = await start();
  const { code, key } = await (await post("", {})).json();
  await phone(origin, code, "someone-1");
  await post(`/${code}/answer`, { player: "someone-1", round: 1, text: "Peter\n\nevent: closed\ndata: {}" });
  const res = await plainFetch(`${origin}/api/rooms/${code}/host`, { headers: { "x-key": key } });
  const reader = res.body.getReader();
  let text = "";
  while (!text.includes("event: answer")) text += Buffer.from((await reader.read()).value);
  await reader.cancel();
  assert.match(text, /"text":"Peter event: closed data: \{\}"/);
});

test("only the game's own files are served", async () => {
  const { raw } = await start();
  for (const path of ["/", "/join", "/Join?room=ABCD", "/index.html", "/base.css", "/icon.svg", "/fonts/figtree-latin-wght-normal.woff2", "/vendor/qrcode.js"]) assert.equal((await raw(path)).status, 200, path);
  for (const path of ["/package.json", "/package-lock.json", "/CLAUDE.md", "/eslint.config.mjs", "/globals.d.ts", "/tsconfig.json", "/.gitignore", "/.git/config", "/.git/HEAD", "/.cache", "/docs/STATUS.md", "/test/relay.test.js",
    "/tools/serve.mjs", "/scripts/secrets.mjs", "/node_modules/jsqr/dist/jsQR.js", "/vendor", "/vendor/", "/fonts/", "/fonts/figtree-LICENSE.txt", "/vendor/../package.json", "/../loaves-and-fishes/package.json", "/..%2fpackage.json",
    "/%2e%2e/%2e%2e/secret.js", "/fonts/..%2f..%2fx.js", "/..\\..\\x.js", "/fonts/..\\tools\\serve.mjs", "/C:/Windows/win.ini", "//server/share/x.js", "/game.js%00.html", "/game.js::$DATA", "/game.js.", "/con.js", "/nul.html", "/%", "/%zz", "/test/load.js"]) {
    const res = await raw(path);
    assert.ok([400, 403, 404].includes(res.status), `${path} gave ${res.status}`);
  }
  assert.equal((await raw("/game.js", {}, "POST")).status, 405);
  assert.equal((await raw("/game.js", {}, "HEAD")).body.length, 0);
});

test("files are sent small, and not sent again when unchanged", async () => {
  const { raw } = await start();
  const big = await raw("/questions-2.js");
  const small = await raw("/questions-2.js", { "accept-encoding": "gzip, br" });
  assert.equal(small.headers["content-encoding"], "gzip");
  assert.ok(small.body.length < big.body.length / 2, `${small.body.length} of ${big.body.length}`);
  assert.deepEqual(require("node:zlib").gunzipSync(small.body), big.body);
  const again = await raw("/questions-2.js", { "accept-encoding": "gzip", "if-none-match": small.headers.etag });
  assert.equal(again.status, 304);
  assert.equal(again.body.length, 0);
  assert.match(small.headers["content-security-policy"], /default-src 'self'/);
});

test("rooms close after their time, or when the leader has gone", async () => {
  const { game, origin, post } = await start({ limits: { heartbeat: 20, roomLife: 60_000, leaderGone: 150 } });
  const { code, key } = await (await post("", {})).json();
  const stop = new AbortController();
  await plainFetch(`${origin}/api/rooms/${code}/host`, { headers: { "x-key": key }, signal: stop.signal });
  const person = await phone(origin, code, "someone-1");
  await pause(300);
  assert.equal(game.rooms.has(code), true, "kept while the leader is there");
  stop.abort();
  await until(() => person.ended, "the room closing");
  assert.match(person.text, /event: closed/);
  assert.equal(game.rooms.size, 0);

  const short = await start({ limits: { heartbeat: 20, roomLife: 100 } });
  const second = await (await short.post("", {})).json();
  await plainFetch(`${short.origin}/api/rooms/${second.code}/host`, { headers: { "x-key": second.key } });
  await until(() => short.game.rooms.size === 0, "the room getting too old, leader or not");
});

test("limits on rooms, people, screens and speed", async () => {
  const { game, origin, post } = await start({ limits: { rooms: 2, players: 2, screens: 1, burst: 3, perSecond: 0 } });
  const first = await (await post("", {})).json();
  const second = await (await post("", {})).json();
  const third = await (await post("", {})).json();
  assert.equal(game.rooms.size, 2);
  assert.equal(game.rooms.has(first.code), false, "the oldest room without a leader makes way");
  for (const { code, key } of [second, third]) await plainFetch(`${origin}/api/rooms/${code}/host`, { headers: { "x-key": key } });
  assert.equal((await post("", {})).status, 503, "but never one in use");

  const { code } = second;
  const one = await phone(origin, code, "person-01");
  assert.equal((await phone(origin, code, "person-02")).status, 200);
  assert.equal((await phone(origin, code, "person-03")).status, 503);
  assert.equal((await phone(origin, code, "person-02")).status, 200, "coming back is always allowed");
  one.stop();
  await until(() => !game.rooms.get(code).players.get("person-01").stream, "a phone leaving");
  assert.equal((await phone(origin, code, "person-03")).status, 200, "and leaving makes room");
  assert.equal((await phone(origin, code)).status, 200);
  assert.equal((await phone(origin, code)).status, 503, "one screen too many");

  const send = (text) => post(`/${code}/answer`, { player: "person-02", round: 1, text });
  assert.deepEqual([(await send("Peter")).status, (await send("John")).status, (await send("James")).status, (await send("Andrew")).status], [200, 200, 200, 429]);
});

test("a room holds at least 500 people, even all behind one router", () => {
  assert.ok(server.LIMITS.players >= 1000 && server.LIMITS.shared >= 500);
  assert.ok(server.LIMITS.shared <= server.LIMITS.players / 2, "and one address can never take it all");
});

test("one address can't fill a room, and gets only a few places once phones have addresses of their own", async () => {
  const { game, origin, post } = await start({ limits: { players: 20, shared: 10, few: 3, spread: 4 } });
  const { code } = await (await post("", {})).json();
  const { players } = game.rooms.get(code);
  let made = 0;
  const join = async () => (await phone(origin, code, `device-${String(++made).padStart(4, "0")}`)).status;
  for (let i = 0; i < 10; i++) assert.equal(await join(), 200, "a church behind one router");
  assert.equal(await join(), 503, "but not the whole room");
  assert.equal(players.size, 10);

  // The rest of the room arrives, each with an address of its own. The test has only one, so they are put in by hand.
  const [first] = players.values();
  players.clear();
  for (let i = 0; i < 4; i++) players.set(`neighbour-${i}`, { ...first, source: `address-${i}`, stream: null });
  for (let i = 0; i < 3; i++) assert.equal(await join(), 200);
  assert.equal(await join(), 503, "three each is plenty here");
  assert.equal([...players.keys()].filter((id) => id.startsWith("neighbour")).length, 4, "and nobody else was pushed out");
  assert.equal((await phone(origin, code, "device-0012")).status, 200, "coming back is still allowed");
  for (const p of players.values()) assert.doesNotMatch(p.source, /127|::1/, "no address is kept as it is");
});

test("one address can't flood a room with answers or screens", async () => {
  const { origin, post } = await start({ limits: { sharedBurst: 4, sharedPerSecond: 0, screensEach: 2 } });
  const { code } = await (await post("", {})).json();
  const sent = [];
  for (let i = 0; i < 6; i++) { await phone(origin, code, `device-000${i}`); sent.push((await post(`/${code}/answer`, { player: `device-000${i}`, round: 1, text: "Peter" })).status); }
  assert.deepEqual(sent, [200, 200, 200, 200, 429, 429]);
  assert.deepEqual([(await phone(origin, code)).status, (await phone(origin, code)).status, (await phone(origin, code)).status], [200, 200, 503]);
});

test("the leader can stop answers from phones, and let them back", async () => {
  const { origin } = await start();
  const { LF_RELAY, LF_PAGE } = globalThis;
  LF_PAGE.store.set("room", null);
  const answers = [], seen = [], troubles = [];
  const leader = await LF_RELAY.host({ onAnswer: (a) => answers.push(a.text), onTrouble: (m) => troubles.push(m) });
  assert.deepEqual(troubles, [""], "a warning from before is cleared as soon as phones can join");
  const person = LF_RELAY.watch(leader.code, { player: "someone-1", onState: (s) => seen.push(s) });
  leader.push(state({ phones: false }));
  await until(() => seen.at(-1)?.phones === false, "the phone being told");
  assert.equal(await person.answer({ round: 1, text: "Peter" }), false, "and not left trying again");
  leader.push(state({ phones: true, left: 20 }));
  await until(() => seen.at(-1)?.phones === true, "the phone being told");
  assert.equal(await person.answer({ round: 1, text: "Andrew" }), true);
  await until(() => answers.length === 1, "the answer");
  assert.deepEqual(answers, ["Andrew"]);
  person.close();
  await leader.close();
  assert.equal((await phone(origin, leader.code, "someone-1")).status, 404);
});

test("a leader who drops out misses nothing, and a reload finds the same room", async () => {
  const { origin, post } = await start();
  const { LF_RELAY, LF_PAGE } = globalThis;
  LF_PAGE.store.set("room", null);
  const before = [], after = [];
  const leader = await LF_RELAY.host({ onAnswer: (a) => before.push(a.text) });
  leader.push(state());
  await phone(origin, leader.code, "someone-1");
  await post(`/${leader.code}/answer`, { player: "someone-1", round: 1, text: "Peter" });
  await until(() => before.length === 1, "the first answer");

  // The leader's page goes away without closing the room: another reader takes over and then drops.
  const { key } = LF_PAGE.store.get("room");
  const stop = new AbortController();
  const taken = await plainFetch(`${origin}/api/rooms/${leader.code}/host`, { headers: { "x-key": key }, signal: stop.signal });
  await taken.body.getReader().read();
  stop.abort();
  await pause(50);
  await post(`/${leader.code}/answer`, { player: "someone-1", round: 1, text: "Andrew" });

  const back = await LF_RELAY.host({ onAnswer: (a) => after.push(a.text) });
  assert.equal(back.code, leader.code);
  await until(() => after.length === 1, "the answer that was waiting");
  assert.deepEqual([before, after], [["Peter"], ["Andrew"]]);
  await back.close();
  assert.equal(LF_PAGE.store.get("room"), null);
});

test("if the server is restarted, the same room and everyone in it come back", async () => {
  const { game, port } = await start();
  const { LF_RELAY, LF_PAGE } = globalThis;
  LF_PAGE.store.set("room", null);
  const troubles = [], seen = [], answers = [];
  const leader = await LF_RELAY.host({ onAnswer: (a) => answers.push(a.text), onTrouble: (m) => troubles.push(m) });
  const person = LF_RELAY.watch(leader.code, { player: "someone-1", onState: (s) => seen.push(s) });
  leader.push(state({ prompt: "before" }));
  await until(() => seen.at(-1)?.prompt === "before", "the question");

  // Pulled out from under everyone, with no goodbye.
  game.rooms.clear();
  await game.close();
  await until(() => troubles.some((m) => m.includes("lost touch")), "the leader being told");
  const waiting = person.answer({ round: 1, text: "Peter" });
  const again = server.createGame({ church: true, address: () => "192.168.1.20" });
  games.push(again);
  await again.listen(port, "127.0.0.1");
  await until(() => again.rooms.has(leader.code), "the same room coming back");
  assert.equal(await waiting, true);
  await until(() => answers.includes("Peter"), "the answer arriving");
  assert.equal(troubles.at(-1), "");
  await until(() => seen.length > 1 && seen.at(-1).prompt === "before", "the phone seeing the same screen");
  person.close();
  await leader.close();
});

test("a phone knows it is connected before the leader has shown anything", async () => {
  const { post } = await start();
  const { code } = await (await post("", {})).json();
  const from = Date.now();
  await new Promise((done) => { const line = globalThis.LF_RELAY.watch(code, { player: "someone-1", onOpen: () => { line.close(); done(); } }); });
  assert.ok(Date.now() - from < 1000);
});

test("someone who joins late gets the time that is really left", async () => {
  const { origin, post } = await start();
  const { code, key } = await (await post("", {})).json();
  await post(`/${code}/state`, state({ left: 20 }), { "x-key": key });
  await pause(400);
  const late = await phone(origin, code, "someone-1");
  await until(() => late.text.includes("event: state"), "the state");
  const { left } = JSON.parse(late.text.match(/data: (.*)/)[1]);
  assert.ok(left < 19.7 && left > 18, `${left}`);
  assert.equal(server.aged({ running: false, left: 20, startsIn: 90 }, 5000).left, 20, "a paused clock stays put");
  assert.equal(server.aged({ running: false, left: 20, startsIn: 90 }, 5000).startsIn, 85);
  assert.equal(server.aged({ running: true, left: 2 }, 5000).left, 0);
});

test("the same question at a second service counts afresh", async () => {
  const { origin, post } = await start();
  const { code, key } = await (await post("", {})).json();
  const at = { "x-key": key };
  await phone(origin, code, "someone-1");
  const res = await plainFetch(`${origin}/api/rooms/${code}/host`, { headers: at });
  let text = "";
  (async () => { for await (const part of res.body) text += Buffer.from(part); })().catch(() => {});
  const answer = () => post(`/${code}/answer`, { player: "someone-1", round: 1, text: "Peter" });
  const heard = () => text.split("event: answer").length - 1;
  await post(`/${code}/state`, state(), at);
  await answer();
  await post(`/${code}/state`, state({ left: 12 }), at);
  await answer();
  await until(() => heard() === 1, "one answer");
  await post(`/${code}/state`, state({ phase: "welcome", questionId: "" }), at);
  await post(`/${code}/state`, state(), at);
  await answer();
  await until(() => heard() === 2, "the second service's answer");
});

test("an unknown room is explained in plain words", async () => {
  await start();
  const told = await new Promise((done) => globalThis.LF_RELAY.watch("ZZZZ", { player: "someone-1", onTrouble: (message, over) => done({ message, over }) }));
  assert.equal(told.over, "refused");
  assert.match(told.message, /four letters/);
});

test("on this computer only, the leader is told phones can't reach it", async () => {
  await start({ church: false });
  globalThis.LF_PAGE.store.set("room", null);
  const told = [];
  const leader = await globalThis.LF_RELAY.host({ onTrouble: (m) => told.push(m) });
  assert.match(leader.url, /^http:\/\/localhost:\d+\/join\?room=/);
  assert.match(told[0], /Start church mode/);
  await leader.close();
});

test("the address for phones is the real network, not a pretend one", () => {
  const v4 = (address, internal = false) => [{ address, family: "IPv4", internal }];
  const all = { "Loopback Pseudo-Interface 1": v4("127.0.0.1", true), "vEthernet (WSL (Hyper-V firewall))": v4("172.23.80.1"), "VirtualBox Host-Only Network": v4("192.168.56.1"), "Bluetooth Network Connection": v4("169.254.252.87"), "NordLynx": v4("10.5.0.2"), "Ethernet 4": v4("192.168.1.152"), "Wi-Fi": v4("192.168.7.9") };
  assert.deepEqual(server.addresses(all, "192.168.1.152").map((a) => a.address), ["192.168.1.152", "192.168.7.9"]);
  assert.equal(server.addresses(all, "10.5.0.2")[0].address, "192.168.1.152", "a VPN never wins");
  assert.equal(server.addresses({ en0: v4("10.0.4.7"), awdl0: v4("169.254.3.3") })[0].address, "10.0.4.7");
  assert.deepEqual(server.addresses({ "Wi-Fi": v4("169.254.100.36") }), [], "not connected");
});

test("codes really scan, and have a clear edge", () => {
  for (const text of ["http://192.168.1.152:5195/join?room=BDHK", "http://10.0.0.4:5195/join?room=XZTV", "https://urm.org/", "https://example.org/give?for=caf\u00e9"]) {
    const svg = globalThis.LF_RELAY.qr(text);
    const size = Number(svg.match(/viewBox="0 0 (\d+) \1"/)[1]);
    const [, light, dark] = svg.match(/fill="#ffffff" d="([^"]+)".*fill="#12301f" d="([^"]+)"/);
    assert.equal(light, `M0 0h${size}v${size}h-${size}z`);
    // Draws the picture the way a browser would, four dots to a square.
    const scale = 4, wide = size * scale, dots = new Uint8ClampedArray(wide * wide * 4).fill(255);
    let edge = size;
    for (const [, x, y, w] of dark.matchAll(/M(\d+) (\d+)h(\d+)v1h-\3z/g)) {
      edge = Math.min(edge, Number(x), Number(y), size - Number(x) - Number(w), size - Number(y) - 1);
      for (let py = y * scale; py < (Number(y) + 1) * scale; py++) for (let px = x * scale; px < (Number(x) + Number(w)) * scale; px++) dots.set([0x12, 0x30, 0x1f, 255], (py * wide + px) * 4);
    }
    assert.equal(edge, 4, "four clear squares on every side");
    assert.equal(jsQR(dots, wide, wide)?.data, text);
  }
});

test("the app opens the network only when a room is, and carries its own pages", async () => {
  let asked = 0;
  const { origin, post } = await start({
    church: false, app: "Small Lunch",
    source: async (name) => (name === "index.html" ? { stamp: "inside", body: () => Buffer.from("<h1>Inside</h1>") } : null),
    joinNetwork: async () => { asked++; return true; },
  });
  const about = async () => (await plainFetch(`${origin}/api/rooms`)).json();
  assert.equal(await (await plainFetch(origin)).text(), "<h1>Inside</h1>");
  assert.equal((await plainFetch(`${origin}/game.js`)).status, 404);
  assert.deepEqual(await about(), { ready: true, network: false, app: "Small Lunch" });
  assert.equal(asked, 0);
  for (let n = 0; n < 2; n++) assert.equal((await post("", {})).status, 201);
  assert.equal(asked, 1);
  assert.equal((await about()).network, true);
});

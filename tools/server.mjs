// The game's own small web server: it shows the pages, and in church mode passes messages between
// the leader's page and phones. Rooms live in memory only and are forgotten. No accounts, no names,
// nothing written to disk. So that one device can't fill a room, a room remembers a scrambled form of each
// address while it is open. Addresses themselves are never kept or printed.
import { createSocket } from "node:dgram";
import { createServer } from "node:http";
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { lstat, readFile } from "node:fs/promises";
import { isIP } from "node:net";
import { hostname } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzip } from "node:zlib";

const zip = promisify(gzip);
const MINUTE = 60_000;

export const LIMITS = {
  rooms: 20, players: 1000, screens: 20, connections: 8000,
  roomLife: 240 * MINUTE, leaderGone: 30 * MINUTE,
  heartbeat: 10_000, phoneGap: 1000, countGap: 300,
  stateBytes: 64 * 1024, smallBytes: 1024, letters: 60,
  // Answers per person: this many at once, then one a second.
  burst: 10, perSecond: 1, perRound: 100,
  // Phones from one network address. On the same Wi-Fi every phone has an address of its own, so once a room has shown
  // that (`spread` different addresses), a few each is plenty. Behind one router a whole church can share an address, so
  // until then one may bring up to half the room, never all of it.
  few: 12, spread: 6, shared: 500, screensEach: 6,
  // Answers from one address: this many at once, then so many a second. Phones over it wait a moment and send again.
  sharedBurst: 120, sharedPerSecond: 30,
  // Answers kept in case the leader's page drops out for a moment.
  kept: 2000,
};

// No vowels or lookalikes, and letters chosen so a code cannot spell something rude.
const LETTERS = "BDHJKMNPRTVXZ";
const TYPES = {
  html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", svg: "image/svg+xml",
  webmanifest: "application/manifest+json", png: "image/png", webp: "image/webp", ico: "image/x-icon", woff2: "font/woff2",
};
const ZIPPED = new Set(["html", "js", "css", "svg", "webmanifest"]);
// The only paths that can ever reach the disk: plain names beside index.html, in fonts/ or in vendor/.
// One dot at most, so config files, type files and anything hidden never match.
const SERVED = /^\/((?:fonts\/|vendor\/)?[a-z0-9][a-z0-9_-]*)\.([a-z0-9]+)$/;
const SAFE = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
};

/** Something the caller did that is not allowed, with words fit to show a person. */
class Refused extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const digest = (text) => createHash("sha256").update(String(text)).digest();
const plainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const event = (name, data, id) => `${id ? `id: ${id}\n` : ""}event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
const code = () => {
  let letters = "";
  while (letters.length < 4) {
    const next = LETTERS[randomInt(LETTERS.length)];
    if (next !== letters.at(-1)) letters += next;
  }
  return letters;
};

/** Where the pages come from: this folder. The Windows app carries its own copy inside instead (tools/app.mjs). */
async function fromFolder(name) {
  const place = join(fileURLToPath(new URL("..", import.meta.url)), name);
  const info = await lstat(place).catch(() => null);
  return info?.isFile() ? { stamp: `${info.mtimeMs}-${info.size}`, body: () => readFile(place) } : null;
}

/** The address this computer uses to reach other networks. Nothing is sent; it only asks which way it would go. */
export const outward = () => new Promise((done) => {
  const socket = createSocket("udp4");
  const finish = (address) => { try { socket.close(); } catch { /* already closed */ } done(address); };
  socket.once("error", () => finish(""));
  socket.connect(9, "192.0.2.1", () => finish(socket.address().address));
});

/** The leader's clocks, moved on by the time that has passed since the message was sent. */
export function aged(state, ms) {
  const now = { ...state };
  if (state.running && typeof state.left === "number") now.left = Math.max(0, state.left - ms / 1000);
  if (typeof state.startsIn === "number") now.startsIn = Math.max(0, state.startsIn - ms / 1000);
  return now;
}

/** True when a caller is on the computer that runs this server, whichever of its own addresses it used. */
export function same(from = "", to = "") {
  const plain = (address) => address.replace(/^::ffff:/, "");
  return plain(from) === "::1" || plain(from).startsWith("127.") || (from !== "" && plain(from) === plain(to));
}

/**
 * The address phones should use, from os.networkInterfaces(). Skips adapters made by virtual machines,
 * VPNs and Bluetooth, and prefers the one the computer reaches the rest of the world through.
 * @returns {{address: string, name: string}[]} best first
 */
export function addresses(interfaces, outward = "") {
  const pretend = /virtual|vethernet|vmware|vbox|hyper-v|wsl|docker|^br-|^veth|utun|\btun|\btap|vpn|tailscale|zerotier|hamachi|wireguard|nordlynx|bluetooth|npcap|awdl|llw|loopback/i;
  return Object.entries(interfaces)
    .flatMap(([name, list = []]) => list.map((a) => ({ ...a, name })))
    .filter((a) => a.family === "IPv4" && !a.internal && !a.address.startsWith("169.254.") && !pretend.test(a.name))
    .map((a) => ({ address: a.address, name: a.name, score: (a.address === outward ? 4 : 0) + (/^(?:192\.168|10|172\.(?:1[6-9]|2\d|3[01]))\./.test(a.address) ? 2 : 0) + (/wi-?fi|wlan|wireless|^en\d|^eth/i.test(a.name) ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .map(({ address, name }) => ({ address, name }));
}

/**
 * @param {{ church?: boolean, address?: () => string, source?: typeof fromFolder, joinNetwork?: () => Promise<boolean>, app?: string, limits?: Partial<typeof LIMITS>, sameComputer?: typeof same }} [options]
 *   church: phones on the network may reach this. address: this computer's address on the network.
 *   source: where a page's file comes from. joinNetwork: lets phones reach this, the first time a room is opened.
 *   sameComputer: only changed by tests, which have no second computer to call from.
 */
export function createGame({ church = false, address = () => "", source = fromFolder, joinNetwork, app = "", limits: changed = {}, sameComputer = same } = {}) {
  const limits = { ...LIMITS, ...changed };
  const rooms = new Map();
  const files = new Map();
  const servers = new Set();
  const names = new Set(["localhost", hostname().toLowerCase(), `${hostname().toLowerCase()}.local`]);

  // ---------------------------------------------------------------- Files

  async function file(path) {
    const [, name, type] = SERVED.exec(path) ?? [];
    if (!name || !Object.hasOwn(TYPES, type)) return null;
    const from = await source(`${name}.${type}`);
    if (!from) return null;
    const { stamp } = from;
    const have = files.get(path);
    if (have?.stamp === stamp) return have.ready;
    const ready = Promise.resolve(from.body()).then(async (body) => ({
      type, body, small: ZIPPED.has(type) ? await zip(body, { level: 9 }) : null,
      tag: `W/"${createHash("sha256").update(body).digest("base64url").slice(0, 20)}"`,
    }));
    ready.catch(() => files.delete(path));
    files.set(path, { stamp, ready });
    return ready;
  }

  async function page(req, res, path) {
    if (req.method !== "GET" && req.method !== "HEAD") throw new Refused(405, "That is not something this page does.");
    // A phone that only typed the address wants to join the room, not the daily game.
    if (path === "/" && church && !here(req)) return void res.writeHead(302, { ...SAFE, Location: "/join", "Cache-Control": "no-store" }).end();
    const wanted = path === "/" ? "/index.html" : /^\/[a-z0-9-]+$/.test(path) ? `${path}.html` : path;
    const found = await file(wanted);
    if (!found) return void res.writeHead(404, { ...SAFE, "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    const { type, body, small, tag } = found;
    // Pages are checked each time, so an update shows at once, but unchanged files are not sent twice.
    const head = { ...SAFE, "Content-Type": TYPES[type], "Cache-Control": type === "woff2" ? "public, max-age=86400" : "no-cache", ETag: tag };
    if (small) head.Vary = "Accept-Encoding";
    if ((req.headers["if-none-match"] ?? "").split(/,\s*/).includes(tag)) return void res.writeHead(304, head).end();
    const packed = small && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
    if (packed) head["Content-Encoding"] = "gzip";
    const out = packed ? small : body;
    res.writeHead(200, { ...head, "Content-Length": out.length }).end(req.method === "HEAD" ? undefined : out);
  }

  // ---------------------------------------------------------------- Who is asking

  // Scrambled with a secret made at the start and never saved, so it says nothing about who was here.
  const salt = randomBytes(16);
  const from = (req) => createHash("sha256").update(salt).update(String(req.socket.remoteAddress).replace(/^::ffff:/, "")).digest("base64url").slice(0, 16);
  const here = (req) => sameComputer(req.socket.remoteAddress, req.socket.localAddress);

  /** Another website must not be able to use the game through someone's browser. */
  function sameSite(req) {
    const { origin, host = "" } = req.headers;
    const site = req.headers["sec-fetch-site"];
    const matches = origin === `http://${host}` || origin === `https://${host}`;
    if ((site && site !== "same-origin" && site !== "none") || (origin ? !matches : req.method === "POST")) throw new Refused(403, "Only the game's own pages can do that.");
  }

  /** Browsers can be tricked into using a stranger's name for this computer; only its real names are answered. */
  function knownHost(req) {
    let name;
    try { name = new URL(`http://${req.headers.host}`).hostname.replace(/^\[|\]$/g, ""); } catch { return false; }
    return isIP(name) > 0 || names.has(name);
  }

  function roomFor(letters) {
    const room = rooms.get(letters.toUpperCase());
    if (!room) throw new Refused(404, "We can't find that room. Check the four letters on the big screen.");
    return room;
  }

  function leaderOnly(req, room) {
    if (!timingSafeEqual(room.key, digest(req.headers["x-key"] ?? ""))) throw new Refused(403, "Only the leader's page can do that.");
  }

  async function read(req, most) {
    if (!/^application\/json\s*(?:;|$)/i.test(req.headers["content-type"] ?? "")) throw new Refused(415, "That message was not in a form the game knows.");
    if (Number(req.headers["content-length"]) > most) throw new Refused(413, "That message is too long.");
    const parts = [];
    let size = 0;
    for await (const part of req) {
      size += part.length;
      if (size > most) throw new Refused(413, "That message is too long.");
      parts.push(part);
    }
    let value;
    try { value = JSON.parse(Buffer.concat(parts).toString("utf8")); } catch { /* answered below */ }
    if (!plainObject(value)) throw new Refused(400, "That message could not be read.");
    return value;
  }

  // ---------------------------------------------------------------- Streams

  /** A connection that stays open and is told things as they happen. */
  function open(req, res, gone) {
    res.writeHead(200, { ...SAFE, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store", Connection: "keep-alive", "X-Accel-Buffering": "no" });
    // Without this a phone hears nothing, not even that it is connected, until there is something to say.
    res.flushHeaders();
    const stream = {
      stuck: false, behind: null,
      send(text) { if (!res.writableEnded && !res.destroyed) res.write(text); },
      /** For news where only the latest matters: a slow phone skips ahead instead of queueing. */
      latest(make, text = make()) {
        if (res.writableNeedDrain) stream.behind = make;
        else stream.send(text);
      },
      beat() {
        // Nothing has got through since the last heartbeat, so nobody is really there.
        if (res.writableNeedDrain && stream.stuck) return void res.destroy();
        stream.stuck = res.writableNeedDrain;
        if (!stream.stuck) stream.send(": still here\n\n");
      },
      end(name) { stream.send(event(name, {})); res.end(); },
    };
    res.on("drain", () => {
      const make = stream.behind;
      stream.stuck = false;
      stream.behind = null;
      if (make) stream.send(make());
    });
    res.on("close", gone);
    return stream;
  }

  const phones = (room) => [...room.players.values()].flatMap((p) => p.stream ?? []);
  const everyone = (room) => [...phones(room), ...room.screens, ...(room.leader ? [room.leader] : [])];
  const stateEvent = (room) => event("state", aged(room.state, Date.now() - room.stateAt));

  function tellPhones(room) {
    clearTimeout(room.later);
    room.later = null;
    room.toldAt = Date.now();
    const text = stateEvent(room);
    for (const phone of phones(room)) phone.latest(() => stateEvent(room), text);
  }

  function countSoon(room) {
    room.counting ??= setTimeout(() => {
      room.counting = null;
      const count = phones(room).length;
      if (count === room.count) return;
      room.count = count;
      room.leader?.send(event("count", { count }));
    }, limits.countGap);
  }

  // ---------------------------------------------------------------- Rooms

  function forget(letters, room, why = "closed") {
    rooms.delete(letters);
    clearTimeout(room.later);
    clearTimeout(room.counting);
    for (const stream of everyone(room)) stream.end(why);
  }

  function makeRoom({ code: wanted, key: known }) {
    // If this server was restarted mid-service, the leader's page asks for its old room back so phones can return to it.
    const asked = typeof wanted === "string" && wanted.length === 4 && [...wanted].every((c) => LETTERS.includes(c)) && typeof known === "string" && /^[\w-]{32}$/.test(known);
    const there = asked && rooms.get(wanted);
    if (there && timingSafeEqual(there.key, digest(known))) return { code: wanted, key: known };
    if (rooms.size >= limits.rooms) {
      const idle = [...rooms].find(([, room]) => !room.leader);
      if (!idle) throw new Refused(503, "Too many rooms are open. Close one and try again.");
      forget(...idle);
    }
    let letters = asked && !there ? wanted : code();
    while (rooms.has(letters)) letters = code();
    const key = asked && !there ? known : randomBytes(24).toString("base64url");
    const now = Date.now();
    rooms.set(letters, {
      key: digest(key), madeAt: now, leaderSeen: now, leader: null, players: new Map(), screens: new Set(), sources: new Map(),
      state: null, stateAt: 0, toldAt: 0, later: null, counting: null, count: 0, turn: 0,
      // Numbered from the clock so numbers keep rising even if the server restarts.
      answers: [], next: now, handed: now,
    });
    return { code: letters, key };
  }

  function lead(req, res, letters, room) {
    room.leader?.end("moved");
    const stream = open(req, res, () => {
      if (room.leader !== stream) return;
      room.leader = null;
      room.leaderSeen = Date.now();
    });
    room.leader = stream;
    room.count = phones(room).length;
    const base = church && address() ? address() : "localhost";
    stream.send(event("room", { code: letters, url: `http://${base}:${req.socket.localPort}/join?room=${letters}`, network: base !== "localhost", open: church, count: room.count }));
    // The same page coming back says what it last heard; a fresh page gets whatever nobody was there to hear.
    const heard = Number(req.headers["last-event-id"]) || room.handed;
    for (const [id, answer] of room.answers) if (id > heard) stream.send(event("answer", answer, id));
    room.handed = room.next;
  }

  function publish(room, state) {
    const before = room.state;
    room.state = state;
    room.stateAt = Date.now();
    for (const screen of room.screens) screen.latest(() => stateEvent(room));
    const changed = (...keys) => !before || keys.some((k) => before[k] !== state[k]);
    // Asking again, even the same question at a second service, starts everyone afresh.
    if (state.phase === "question" && changed("phase", "round", "questionId")) room.turn++;
    // Phones hear about a new screen at once, and about running totals about once a second.
    if (changed("phase", "round", "questionId", "running", "clock")) return tellPhones(room);
    room.later ??= setTimeout(tellPhones, Math.max(0, room.toldAt + limits.phoneGap - Date.now()), room);
  }

  function follow(req, res, room, player) {
    if (player === null) {
      const source = from(req);
      if (room.screens.size >= limits.screens || [...room.screens].filter((s) => s.source === source).length >= limits.screensEach) throw new Refused(503, "Too many screens are showing this room.");
      const screen = open(req, res, () => room.screens.delete(screen));
      screen.source = source;
      room.screens.add(screen);
      if (room.state) screen.send(stateEvent(room));
      return;
    }
    if (!/^[\w-]{8,40}$/.test(player)) throw new Refused(400, "That message could not be read.");
    let person = room.players.get(player);
    if (!person) {
      const source = from(req);
      /** Someone who has left makes way, or nobody does. */
      const makeWay = (able) => {
        const left = [...room.players].find(([, p]) => !p.stream && able(p));
        if (!left) throw new Refused(503, "This room is full. You can still play along out loud.");
        room.players.delete(left[0]);
      };
      const mine = [...room.players.values()].filter((p) => p.source === source).length;
      const others = new Set([...room.players.values()].map((p) => p.source)).size - (mine ? 1 : 0);
      if (mine >= (others >= limits.spread ? limits.few : limits.shared)) makeWay((p) => p.source === source);
      else if (room.players.size >= limits.players) makeWay(() => true);
      person = { source, stream: null, allowance: limits.burst, at: Date.now(), turn: 0, said: new Set() };
      room.players.set(player, person);
    }
    person.stream?.end("moved");
    const stream = open(req, res, () => {
      if (person.stream === stream) person.stream = null;
      countSoon(room);
    });
    person.stream = stream;
    countSoon(room);
    if (room.state) stream.send(stateEvent(room));
  }

  function answer(room, { player, round, text, side = null }) {
    const said = typeof text === "string" ? text.replace(/[\p{C}\s]+/gu, " ").trim() : "";
    if (typeof player !== "string" || !Number.isInteger(round) || round < 0 || round > 99 || !said || said.length > limits.letters || ![null, 0, 1].includes(side)) throw new Refused(400, "That answer could not be read.");
    const person = room.players.get(player);
    if (!person) throw new Refused(409, "Join the room first.");
    if (room.state?.phones === false) throw new Refused(403, "The leader has turned off answers from phones.");
    const now = Date.now();
    const shared = room.sources.get(person.source) ?? { allowance: limits.sharedBurst, at: now };
    room.sources.set(person.source, shared);
    shared.allowance = Math.min(limits.sharedBurst, shared.allowance + ((now - shared.at) / 1000) * limits.sharedPerSecond);
    shared.at = now;
    if (shared.allowance < 1) throw new Refused(429, "Slow down a little.");
    person.allowance = Math.min(limits.burst, person.allowance + ((now - person.at) / 1000) * limits.perSecond);
    person.at = now;
    if (person.allowance < 1) throw new Refused(429, "Slow down a little.");
    person.allowance -= 1;
    shared.allowance -= 1;
    if (person.turn !== room.turn) { person.turn = room.turn; person.said.clear(); }
    // The same answer sent twice counts once.
    const same = `${round} ${said.toLowerCase()}`;
    if (person.said.has(same)) return;
    if (person.said.size >= limits.perRound) throw new Refused(429, "That is plenty for one round.");
    person.said.add(same);
    const entry = [++room.next, { player, round, text: said, side }];
    room.answers.push(entry);
    if (room.answers.length > limits.kept) room.answers.shift();
    if (!room.leader) return;
    room.leader.send(event("answer", entry[1], entry[0]));
    room.handed = room.next;
  }

  // ---------------------------------------------------------------- Requests

  async function relay(req, res, url) {
    sameSite(req);
    const [, letters, action] = /^\/api\/rooms(?:\/([a-z]{4})\/([a-z]+))?$/.exec(url.pathname.toLowerCase()) ?? [null, "", "?"];
    const reply = (status, body) => res.writeHead(status, { ...SAFE, "Content-Type": "application/json", "Cache-Control": "no-store" }).end(JSON.stringify(body));
    switch (`${req.method} ${action ?? ""}`) {
      case "GET ": return reply(200, { ready: true, network: church, ...(app ? { app } : {}) });
      case "POST ": {
        // Phones have no reason to open rooms, so nobody in the room can fill the server with them.
        if (!here(req)) throw new Refused(403, "Rooms can only be opened on the computer that runs the game.");
        const wanted = await read(req, limits.smallBytes);
        if (!church && joinNetwork) church = await joinNetwork();
        return reply(201, makeRoom(wanted));
      }
      case "GET host": {
        const room = roomFor(letters);
        leaderOnly(req, room);
        return lead(req, res, letters.toUpperCase(), room);
      }
      case "POST state": {
        const room = roomFor(letters);
        leaderOnly(req, room);
        publish(room, await read(req, limits.stateBytes));
        return reply(200, {});
      }
      case "POST close": {
        const room = roomFor(letters);
        leaderOnly(req, room);
        await read(req, limits.smallBytes);
        forget(letters.toUpperCase(), room);
        return reply(200, {});
      }
      case "GET watch": return follow(req, res, roomFor(letters), url.searchParams.get("p"));
      case "POST answer": {
        const room = roomFor(letters);
        answer(room, await read(req, limits.smallBytes));
        return reply(200, {});
      }
      default: throw new Refused(404, "Not found.");
    }
  }

  async function handle(req, res) {
    req.on("error", () => {});
    res.on("error", () => {});
    try {
      let url;
      try { url = new URL(req.url, "http://game"); } catch { throw new Refused(400, "That address could not be read."); }
      if (!knownHost(req)) throw new Refused(403, "Open the game with the address shown on the big screen.");
      if (url.pathname.startsWith("/api/")) await relay(req, res, url);
      else await page(req, res, url.pathname.toLowerCase());
    } catch (error) {
      if (!(error instanceof Refused) && !["ECONNRESET", "ERR_STREAM_PREMATURE_CLOSE"].includes(error.code)) console.error("Something went wrong:", error);
      if (res.headersSent || res.destroyed) return void res.destroy();
      const { status = 500, message } = error instanceof Refused ? error : {};
      // Whatever is left of an unread message is dropped with the connection.
      res.writeHead(status, { ...SAFE, "Content-Type": "application/json", "Cache-Control": "no-store", Connection: "close" })
        .end(JSON.stringify({ error: message ?? "Something went wrong. Try again." }));
    }
  }

  const beating = setInterval(() => {
    const now = Date.now();
    for (const [letters, room] of rooms) {
      if (now - room.madeAt > limits.roomLife || (!room.leader && now - room.leaderSeen > limits.leaderGone)) forget(letters, room);
      else for (const stream of everyone(room)) stream.beat();
    }
  }, limits.heartbeat);
  beating.unref();

  return {
    rooms,
    /** @param {number} port @param {string} host @returns {Promise<number>} the port in use */
    listen(port, host) {
      const server = createServer({ headersTimeout: 10_000, requestTimeout: 15_000, keepAliveTimeout: 30_000 }, handle);
      server.maxConnections = limits.connections;
      server.on("clientError", (_error, socket) => { if (socket.writable) socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n"); else socket.destroy(); });
      return new Promise((done, fail) => {
        server.once("error", fail);
        server.listen(port, host, () => {
          server.off("error", fail);
          server.on("error", () => {});
          servers.add(server);
          done(server.address().port);
        });
      });
    },
    async close() {
      clearInterval(beating);
      for (const [letters, room] of rooms) forget(letters, room);
      await Promise.all([...servers].map((server) => new Promise((done) => { server.close(done); server.closeAllConnections(); })));
      servers.clear();
    },
  };
}

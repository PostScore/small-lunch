// Phones: how the leader's page and people's phones talk through the game's own server.
// Needs that server, so it does nothing when a page is opened by double-clicking.
(() => {
  // The server says hello every ten seconds. Longer than this without a word and the line is dead.
  const SILENT = 25_000;
  const api = (path) => `${location.origin}/api/rooms${path}`;
  const post = (path, body, key) => fetch(api(path), {
    method: "POST", headers: { "Content-Type": "application/json", ...(key ? { "x-key": key } : {}) }, body: JSON.stringify(body), signal: AbortSignal.timeout?.(10_000),
  });
  const words = async (res) => (await res.json().catch(() => ({}))).error ?? "Something went wrong. Try again.";

  // The leader's pages can draw codes. Phones do not need to, and leave the extra file out with data-no-codes.
  let drawing;
  const here = globalThis.document?.currentScript;
  function codes() {
    drawing ??= new Promise((done) => {
      if (globalThis.qrcode || !globalThis.document) return done();
      const script = document.createElement("script");
      script.src = "vendor/qrcode.js";
      script.onload = script.onerror = () => done();
      document.head.append(script);
    });
    return drawing;
  }
  if (here && !("noCodes" in here.dataset)) codes();

  /** A link as a code to scan: an SVG string, dark on white with the quiet edge scanners need. "" if codes can't be drawn. */
  function qr(text) {
    const make = globalThis.qrcode;
    if (!make) return "";
    make.stringToBytes = make.stringToBytesFuncs["UTF-8"];
    const code = make(0, "M");
    code.addData(String(text));
    code.make();
    const count = code.getModuleCount();
    let path = "";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        const from = col;
        while (col < count && code.isDark(row, col)) col++;
        if (col > from) path += `M${from + 4} ${row + 4}h${col - from}v1h-${col - from}z`;
      }
    }
    const size = count + 8;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Code to scan with a phone camera" shape-rendering="crispEdges"><path fill="#ffffff" d="M0 0h${size}v${size}h-${size}z"/><path fill="#12301f" d="${path}"/></svg>`;
  }

  /** True when the game's server is there, so phones can be offered. */
  async function available() {
    if (!location.protocol.startsWith("http")) return false;
    try {
      const res = await fetch(api(""), { cache: "no-store", signal: AbortSignal.timeout?.(4000) });
      return res.ok && (await res.json()).ready === true;
    } catch { return false; }
  }

  /**
   * Keeps a stream open for as long as it is wanted, trying again with growing waits.
   *   path(): where to connect.  headers(): sent with each try.
   *   on(name, data): something arrived.  up(): connected.
   *   down({ status, error }, tries): dropped or refused. Return false to stop for good.
   */
  function listen({ path, headers = () => ({}), on, up, down }) {
    let stopped = false, hurry = false, tries = 0, last = "", control, wake = () => {};

    function take(block) {
      let name = "", data = "";
      for (const line of block.split("\n")) {
        if (line.startsWith("event: ")) name = line.slice(7);
        else if (line.startsWith("data: ")) data = line.slice(6);
        else if (line.startsWith("id: ")) last = line.slice(4);
      }
      if (!name || stopped) return;
      // A mistake in the page should show up in the console, not drop the connection.
      try { on(name, JSON.parse(data)); } catch (error) { console.error(error); }
    }

    async function once() {
      let heard = Date.now();
      control = new AbortController();
      const watching = setInterval(() => { if (Date.now() - heard > SILENT) control.abort(); }, 2000);
      try {
        const res = await fetch(api(path()), { cache: "no-store", signal: control.signal, headers: { ...headers(), ...(last ? { "Last-Event-ID": last } : {}) } });
        if (!res.ok) return { status: res.status, error: await words(res) };
        tries = 0;
        up();
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let waiting = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done || stopped) return { status: 0 };
          heard = Date.now();
          waiting += decoder.decode(value, { stream: true });
          const blocks = waiting.split("\n\n");
          waiting = blocks.pop();
          blocks.forEach(take);
        }
      } catch { return { status: 0 }; } finally { clearInterval(watching); }
    }

    const again = () => { hurry = true; control?.abort(); wake(); };
    const shown = () => { if (document.visibilityState === "visible") again(); };
    const back = (e) => { if (e.persisted) again(); };
    function stop() {
      stopped = true;
      control?.abort();
      wake();
      globalThis.document?.removeEventListener("visibilitychange", shown);
      globalThis.removeEventListener?.("online", again);
      globalThis.removeEventListener?.("pageshow", back);
    }
    // A phone that wakes up may think it is still connected when it is not, so it always starts afresh.
    globalThis.document?.addEventListener("visibilitychange", shown);
    globalThis.addEventListener?.("online", again);
    globalThis.addEventListener?.("pageshow", back);

    (async () => {
      while (!stopped) {
        hurry = false;
        const end = await once();
        if (stopped) return;
        if (hurry) continue;
        if ((await down(end, ++tries)) === false) return stop();
        if (stopped) return;
        // Spread out, so a room full of phones does not all come back in the same moment.
        const pause = Math.min(8000, 300 * 2 ** (tries - 1)) * (0.7 + Math.random() * 0.6);
        if (!hurry) await new Promise((r) => { wake = r; setTimeout(r, pause); });
      }
    })();
    return { stop };
  }

  /** The leader's clocks, moved on when a message had to wait. */
  function aged(state, ms) {
    if (ms < 250) return state;
    const now = { ...state };
    if (state.running && typeof state.left === "number") now.left = Math.max(0, state.left - ms / 1000);
    if (typeof state.startsIn === "number") now.startsIn = Math.max(0, state.startsIn - ms / 1000);
    return now;
  }

  /**
   * Opens a room, or goes back to the one this computer opened earlier, so reloading the leader's page is safe.
   * Resolves to { code, url, qr, push(state), close() }. Rejects with an Error in plain words.
   * onTrouble(message) gets "" once phones can join, and again whenever a trouble is over.
   */
  function host({ onAnswer, onCount, onTrouble = () => {} }) {
    const store = globalThis.LF_PAGE?.store ?? { get: () => null, set() {} };
    let room = store.get("room"), latest = null, at = 0, fresh = false, busy = false, connected = false, standing = "", told = null;
    if (!room || !(Date.now() < room.until)) room = null;
    const tell = (message) => { if (message !== told) { told = message; onTrouble(message); } };

    /** Also how a room comes back, with the same code, after the server was restarted. */
    async function make() {
      const res = await post("", room ? { code: room.code, key: room.key } : {});
      if (!res.ok) throw new Error(await words(res));
      const { code, key } = await res.json();
      room = { code, key, until: room?.code === code ? room.until : Date.now() + 4 * 3_600_000 };
      store.set("room", room);
    }

    // One message at a time, always the newest, so phones never go back to an older screen.
    async function send() {
      if (busy || !connected) return;
      busy = true;
      while (fresh && connected) {
        fresh = false;
        try {
          const res = await post(`/${room.code}/state`, aged(latest, Date.now() - at), room.key);
          if (res.status === 413) console.error("The screen is too big to send to phones.");
          else if (!res.ok) throw new Error(await words(res));
        } catch {
          fresh = true;
          await new Promise((r) => setTimeout(r, 1000));
        }
      }
      busy = false;
    }

    return new Promise((done, fail) => {
      let settled = false, line;
      const controls = {
        code: "", url: "", qr: "",
        push(state) { latest = state; at = Date.now(); fresh = true; send(); },
        async close() {
          line.stop();
          connected = false;
          store.set("room", null);
          await post(`/${room.code}/close`, {}, room.key).catch(() => {});
        },
      };
      Promise.all([make(), codes()]).then(() => {
        line = listen({
          path: () => `/${room.code}/host`,
          headers: () => ({ "x-key": room.key }),
          up() { connected = true; fresh = latest !== null; send(); },
          on(name, data) {
            if (name === "answer") onAnswer?.(data);
            else if (name === "count") onCount?.(data.count);
            else if (name === "moved") { connected = false; line.stop(); tell("The game was opened in another window, so phones now answer there."); }
            else if (name === "closed") { connected = false; line.stop(); tell("This room has been open a long time and has closed. Reload this page to open a new one."); store.set("room", null); }
            else if (name === "room") {
              Object.assign(controls, { code: data.code, url: data.url, qr: qr(data.url) });
              standing = data.network ? "" : data.open ? "This computer isn't on Wi-Fi or a wired network, so phones can't join yet." : "Phones can't reach this computer yet. Close the game, then double-click “Start church mode” in the game's folder, with this computer on the same Wi-Fi as the phones.";
              tell(standing);
              if (!settled) { settled = true; done(controls); }
              onCount?.(data.count);
            }
          },
          async down({ status }, tries) {
            connected = false;
            if (status === 404 || status === 403) await make().catch(() => {});
            if (tries > 1) tell("Phones have lost touch with this computer. Check that the game's window is still open. They will come back by themselves.");
          },
        });
      }).catch((error) => {
        const message = error instanceof TypeError ? "Phones can't be switched on right now. Check that the game's window is still open." : error.message;
        tell(message);
        fail(new Error(message));
      });
    });
  }

  /**
   * Follows a room. With `player` (this phone's random id) it can also answer; without, it is a big screen.
   *   onState(state): what to show.  onOpen(): connected, perhaps before the leader has shown anything.
   *   onTrouble(message, over): "" when the trouble has passed. When it has stopped trying, `over` says why:
   *     "closed", "moved" (open in another tab) or "refused" (no such room).
   */
  function watch(code, { player, onState, onOpen, onTrouble = () => {} }) {
    const waiting = [];
    let connected = false, everOpen = false, lostAt = 0, sending = false, told = "";
    const tell = (message, over = "") => { if (message !== told || over) { told = message; onTrouble(message, over); } };
    const line = listen({
      path: () => `/${encodeURIComponent(code)}/watch${player ? `?p=${encodeURIComponent(player)}` : ""}`,
      up() { connected = everOpen = true; lostAt = 0; tell(""); onOpen?.(); send(); },
      on(name, data) {
        if (name === "state") onState?.(data);
        else if (name === "closed" || name === "moved") {
          finish();
          tell(name === "closed" ? "This game has finished." : "This room is open in another tab.", name);
        }
      },
      down({ status, error }, tries) {
        connected = false;
        lostAt ||= Date.now();
        // A room that was there a moment ago may be on its way back, so give it a while.
        if (status >= 400 && status < 500 && !(everOpen && status === 404 && Date.now() - lostAt < 90_000)) {
          finish();
          if (everOpen) tell("This game has finished.", "closed"); else tell(error, "refused");
          return false;
        }
        if (tries > 1) tell(status === 503 ? error : "We lost touch with the game. Trying again. Check you're on the same Wi-Fi.");
      },
    });

    function finish() {
      connected = false;
      line?.stop();
      for (const item of waiting.splice(0)) item.done(false);
    }

    // Answers wait their turn, and wait for the signal to come back, but not for ever.
    async function send() {
      if (sending) return;
      sending = true;
      while (waiting.length && connected) {
        const { body, since, done } = waiting[0];
        let sent = null;
        try {
          const res = await post(`/${encodeURIComponent(code)}/answer`, body);
          if (res.ok) sent = true;
          else if (![404, 409, 429].includes(res.status) && res.status < 500) sent = false;
        } catch { /* try again */ }
        if (sent === null && Date.now() - since > 30_000) sent = false;
        if (sent === null) await new Promise((r) => setTimeout(r, 1000 + Math.random() * 500));
        else { waiting.shift(); done(sent); }
      }
      sending = false;
    }

    return {
      /** Resolves to true once the leader's side has it. */
      answer({ round, text, side = null }) {
        return new Promise((done) => { waiting.push({ body: { player, round, text, side }, since: Date.now(), done }); send(); });
      },
      close: finish,
    };
  }

  globalThis.LF_RELAY = { available, host, watch, qr };
})();

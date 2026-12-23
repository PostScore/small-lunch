// The big screen. It only shows what it is told: by the leader's page that opened it, by the page it sits inside
// (the leader's preview), or by a room it follows (stage.html?room=CODE). It never decides anything.
(() => {
  const { escape } = globalThis.LF_PAGE;
  const words = document.getElementById("words");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const crowd = globalThis.LF_createCrowd(document.getElementById("hill"), { stage: true });
  const framed = window.parent !== window;
  const leader = framed ? window.parent : window.opener;
  const code = new URLSearchParams(location.search).get("room");
  const number = (n) => Number(n || 0).toLocaleString("en-US");
  const people = (n) => `${number(n)} ${n === 1 ? "person" : "people"}`;
  const sound = (name) => { if (code && state?.sound !== false) globalThis.LF_SOUNDS?.play(name); };

  // told: whether anyone has said what to show, even if it was a black screen.
  let state = null, told = false, came = 0, key = "", view = null, fed = -1, gathered = 1, timers = [];

  // ---------------------------------------------------------------- What each moment looks like
  const RAYS = 24;
  const sun = () => `<div class="sun" role="timer"><svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="70"/>${Array.from({ length: RAYS }, (_, i) => {
    const a = (i / RAYS) * Math.PI * 2 - Math.PI / 2;
    return `<line x1="${(Math.cos(a) * 81).toFixed(1)}" y1="${(Math.sin(a) * 81).toFixed(1)}" x2="${(Math.cos(a) * 94).toFixed(1)}" y2="${(Math.sin(a) * 94).toFixed(1)}"/>`;
  }).join("")}</svg><div><strong></strong></div></div>`;
  const tally = (s) => (s.sides
    ? `<div class="tally two">${s.sides.map((side, i) => `<p><span>${escape(side.name)}</span><strong data-side="${i}">${number(side.fed)}</strong></p>`).join("")}</div>`
    : `<p class="tally"><strong data-fed>${number(Math.max(0, fed))}</strong><span>of 5,000 fed</span></p>`);
  const place = (s) => (s.rounds > 1 ? `<p class="place">Question ${s.round} of ${s.rounds}</p>` : "");
  const qr = (url) => { try { return globalThis.LF_RELAY?.qr?.(url) ?? ""; } catch { return ""; } };
  const short = (url) => String(url).replace(/^https?:\/\/(?:www\.)?/, "").replace(/[/?#].*$/, "").slice(0, 60);
  /** A web address people can read off the screen: all of it when it is short, otherwise just the site. */
  const address = (url) => { const all = String(url).replace(/^https?:\/\/(?:www\.)?/, "").replace(/\/$/, ""); return all.length <= 26 ? all : short(url); };
  /** The words of a verse, a clause at a time. */
  const clauses = (text) => text.split(/(?<=[;.:?!][”"’]?) /).map((part, i) => `<span class="rise" style="--i:${(0.2 + i * 1.1).toFixed(1)}">${escape(part)}</span>`).join(" ");

  const VIEWS = {
    welcome: (s) => `
      ${s.join ? `<div class="join">${qr(s.join.url) || ""}<p>Or use your phone<strong>${escape(s.join.code)}</strong>${escape(short(s.join.url))}/join</p></div>` : ""}
      ${s.church ? `<p class="where">${escape(s.church)}</p>` : ""}
      <h1>Can we feed 5,000 people?</h1>
      <p class="lead">Call out answers to a few Bible questions. The rarer the answer, the more people it feeds.</p>
      ${s.sides ? `<p class="lead">Two sides, one hillside: ${escape(s.sides[0].name)} and ${escape(s.sides[1].name)}.</p>` : ""}
      <p class="starts" ${s.startsIn === null || s.startsIn === undefined ? "hidden" : ""}></p>`,
    question: (s) => `
      <aside class="gauge">${sun()}${tally(s)}</aside>
      ${place(s)}
      <h1>${escape(s.prompt)}</h1>
      ${s.hint ? `<p class="hint">${escape(s.hint)}</p>` : ""}
      <ul class="wall"></ul>`,
    reveal(s) {
      const over = s.roundBaskets ? `, with ${s.roundBaskets === 1 ? "a basket" : `${s.roundBaskets} baskets`} left over` : "";
      const lead = !s.roundFed ? "The hillside is still waiting. There is more to come."
        : s.roundFull ? `Everyone on this part of the hill has eaten${over}.`
          : s.rounds > 1 ? `${number(s.fed)} of the 5,000 have eaten so far.` : "There are 5,000 on the hillside.";
      return `
      ${place(s)}
      <h1>${s.roundFed ? `That fed ${people(s.roundFed)}.` : "That was a hard one."}</h1>
      <p class="lead">${lead}</p>
      ${s.unsaid?.length ? `<div class="missed"><h2>${s.found?.length ? "Nobody said" : "You could have said"}</h2><ul>${s.unsaid.map((a, i) => `<li class="rise" style="--i:${0.5 + i * 0.45}">${escape(a.name)}<span class="ref">${escape(a.ref)}</span></li>`).join("")}</ul></div>` : `<p class="lead">${s.allFound ? "You found every answer there is." : "You found nearly every answer there is."}</p>`}`;
    },
    total: (s) => (s.fed >= 5000
      ? '<h1>You fed all 5,000.</h1><p class="lead">Every person on the hillside has eaten.</p>'
      : `<h1>You brought enough for ${people(s.fed)}.</h1><p class="lead rise" style="--i:1.6">There are 5,000 on the hillside.</p>`),
    miracle(s) {
      if (s.step === 0) return `<blockquote>${clauses(s.miracle?.text ?? "")}</blockquote><p class="ref rise" style="--i:4.6">${escape(s.miracle?.ref ?? "John 6:11")}</p>`;
      if (s.step === 1) return `<h1><strong class="big" data-fed>${number(Math.max(0, fed))}</strong>${s.brought >= 5000 ? "Everyone ate." : "And everyone ate."}</h1>`;
      if (s.step === 2) return '<h1>And there was food left over.</h1><p class="lead rise" style="--i:.8">Twelve baskets of it. <span class="ref">John 6:13</span></p>';
      return '<h1 class="last rise">It was never about having enough.</h1>';
    },
    closing(s) {
      const { ref, text, bridge, ask, custom, cause } = s.closing ?? {};
      if (!s.step) {
        return `${text ? `<blockquote>${escape(text)}</blockquote>${ref ? `<p class="ref">${escape(ref)}</p>` : ""}` : ref ? `<h1>${escape(ref)}</h1>` : ""}
          ${bridge ? (text || ref ? `<p class="lead rise" style="--i:1.2">${escape(bridge)}</p>` : `<h1>${escape(bridge)}</h1>`) : ""}${text || ref || bridge ? "" : `<h1>${escape(s.church || "Thank you for playing.")}</h1>`}`;
      }
      const code = cause?.url ? qr(cause.url) : "";
      return `${cause ? `<div class="cause">${code}<p>${escape(cause.name)}${cause.url ? `<br>${escape(address(cause.url))}` : ""}</p></div>` : ""}
        ${ask ? `<p class="where">Something to think about</p><h1 class="ask">${escape(ask)}</h1>` : ""}
        ${custom ? `<p class="${ask ? "lead" : "lead own where"} own">${escape(custom)}</p>` : ""}
        ${!ask && !custom ? `<h1>${cause ? "Would you like to help?" : "Thank you for playing."}</h1>` : ""}`;
    },
  };

  // ---------------------------------------------------------------- Making it fit
  const height = () => window.innerHeight;
  const unit = () => Math.min(window.innerWidth / 1440, window.innerHeight / 1080);
  // How far down the words may reach in each view. The crowd is the rest of the picture.
  const REACH = { welcome: 0.6, question: 0.7, reveal: 0.62, total: 0.5, miracle: 0.56, closing: 0.7, alone: 0.95 };

  function fit() {
    if (!view) return;
    const inner = view.firstElementChild;
    // An older, squarer projector has less width for answers, so they may go further down.
    const reach = REACH[view.dataset.kind] + (view.dataset.kind === "question" && window.innerWidth / window.innerHeight < 1.5 ? 0.1 : 0);
    const room = height() * (reach - 0.05);
    const wall = inner.querySelector(".wall");
    for (let s = 1; ; s -= 0.035) {
      inner.style.setProperty("--s", s.toFixed(2));
      // A question stays in the sky, so its answers can start above the crowd. It never goes under 88.
      if (s <= (wall ? 0.79 : 0.45) || (wall ? wall.offsetTop : inner.offsetHeight) <= (wall ? height() * 0.36 : room)) break;
    }
    // With a lot of answers up, the question itself gives way a little too.
    if (wall) {
      let all = fitWall(wall, room);
      for (let s = Number(inner.style.getPropertyValue("--s")); !all && s > 0.8; all = fitWall(wall, room)) inner.style.setProperty("--s", (s -= 0.07).toFixed(2));
      // Then the answers may cover more of the crowd, before any are left out.
      for (let extra = 0.05; !all && extra <= 0.1; extra += 0.05) all = fitWall(wall, room + height() * extra);
    }
    haze();
  }
  /** True when everything fits without leaving any out. */
  function fitWall(wall, room) {
    const items = [...wall.children];
    for (const item of items) item.hidden = false;
    const others = wall.querySelector(".others");
    if (others) others.hidden = true;
    for (let w = Math.min(1.2, Number(wall.dataset.w ?? 1.2)); ; w -= 0.1) {
      wall.style.setProperty("--w", w.toFixed(2));
      wall.dataset.w = String(w);
      wall.classList.toggle("tight", w <= 0.85);
      if (wall.offsetTop + wall.offsetHeight <= room) return true;
      if (w <= 0.65) break;
    }
    // Still too many: empty places go first, then the oldest common answers, which everyone has seen.
    const order = [...items.filter((i) => i.classList.contains("blank")).reverse(), ...[1, 2, 3, 4].flatMap((t) => items.filter((i) => i.classList.contains(`t${t}`)))];
    let gone = 0;
    for (const item of order) {
      item.hidden = true;
      if (!item.classList.contains("blank")) {
        gone++;
        others.hidden = false;
        others.textContent = `and ${gone} more`;
      }
      if (wall.offsetTop + wall.offsetHeight <= room) break;
    }
    return false;
  }
  function haze() {
    const inner = view.firstElementChild;
    const bottom = height() * 0.05 + inner.offsetHeight + 130 * unit();
    document.getElementById("haze").classList.toggle("deep", bottom > height() * 0.48 + 135 * unit());
    document.documentElement.style.setProperty("--mist-end", `${Math.round(Math.max(bottom, height() * 0.3))}px`);
  }

  // ---------------------------------------------------------------- Showing it
  const later = (work, wait) => timers.push(setTimeout(work, wait));

  function build(kind, html) {
    for (const t of timers.splice(0)) clearTimeout(t);
    const old = view;
    view = document.createElement("section");
    view.className = `view ${kind} coming`;
    view.dataset.kind = kind;
    view.innerHTML = `<div class="inner">${html}</div>`;
    words.append(view);
    if (old) {
      old.classList.add("going");
      setTimeout(() => old.remove(), 260);
    }
    fit();
    const now = view;
    setTimeout(() => now.classList.remove("coming"), old ? 200 : 20);
  }

  function drawWall(s, fresh) {
    const wall = view.querySelector(".wall");
    const had = new Set([...wall.querySelectorAll("[data-name]")].map((li) => li.dataset.name));
    const names = new Set(s.found.map((f) => f.name));
    for (const li of wall.querySelectorAll("[data-name]")) if (!names.has(li.dataset.name)) li.remove();
    let landed = 0;
    for (const f of s.found) {
      if (had.has(f.name)) continue;
      const li = document.createElement("li");
      li.dataset.name = f.name;
      li.className = `t${Number(f.tier) || 1}${fresh ? "" : " land"}`;
      if (!fresh) li.style.animationDelay = `${landed++ * 90}ms`;
      li.innerHTML = `<b>${escape(f.name)}</b>${f.tier >= 4 ? `<small>${f.tier === 5 ? "very rare" : "rare"}</small>` : ""} `;
      wall.insertBefore(li, wall.querySelector(".blank, .others"));
    }
    [...wall.querySelectorAll(".t4, .t5")].forEach((li, i, all) => li.classList.toggle("fresh", i >= all.length - 3));
    if (!wall.querySelector(".others")) wall.insertAdjacentHTML("beforeend", '<li class="others" hidden></li>');
    const blanks = Math.max(0, (s.size ?? 0) - s.found.length);
    const now = wall.querySelectorAll(".blank");
    for (let i = now.length; i < blanks; i++) wall.querySelector(".others").insertAdjacentHTML("beforebegin", '<li class="blank" aria-hidden="true"></li>');
    for (let i = blanks; i < now.length; i++) now[i].remove();
    fit();
  }

  function count(n) {
    for (const el of view?.querySelectorAll("[data-fed]") ?? []) el.textContent = number(n);
  }
  function hill(s, instant) {
    const quick = instant || calm.matches;
    if (s.fed !== fed || instant) {
      fed = s.fed;
      if (s.sides && crowd.feedSides) crowd.feedSides(s.sides[0].fed, s.sides[1].fed, count, quick);
      else crowd.feed(s.fed, count, quick);
    }
    for (const el of view.querySelectorAll("[data-side]")) el.textContent = number(s.sides?.[el.dataset.side]?.fed);
  }

  let stood = -1;
  function baskets(s, instant) {
    if (s.baskets === stood) return;
    const from = Math.max(0, stood);
    stood = s.baskets;
    // At the end the twelve baskets come one at a time.
    if (s.phase === "miracle" && s.step === 2 && !instant && !calm.matches) {
      for (let n = from + 1; n <= s.baskets; n++) later(() => { crowd.baskets?.(n); sound("basket"); }, 700 + (n - from) * 420);
    } else crowd.baskets?.(s.baskets);
  }

  /** People come over the hill while the room fills up. */
  function gather(instant) {
    if (state.phase !== "welcome") {
      if (gathered !== 1) { gathered = 1; crowd.arrive?.(1, instant); }
      return;
    }
    const waited = (performance.now() - came) / 1000;
    const share = typeof state.startsIn === "number" ? 1 - Math.min(1, Math.max(0, state.startsIn - waited) / 600) * 0.92 : Math.min(1, 0.12 + (performance.now() - opened) / 50_000);
    if (Math.abs(share - gathered) < 0.004 && share !== 1) return;
    gathered = share;
    crowd.arrive?.(share, instant);
  }
  let opened = performance.now();

  function clock() {
    if (!state || !view) return;
    const past = (performance.now() - came) / 1000;
    if (state.phase === "welcome") {
      gather(false);
      const el = view.querySelector(".starts");
      if (!el || typeof state.startsIn !== "number") return;
      const left = Math.max(0, Math.round(state.startsIn - past));
      const text = left ? `We start in <strong>${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</strong>` : "We're about to start.";
      if (el.dataset.text !== text) { el.dataset.text = text; el.innerHTML = text; }
    }
    const face = view.querySelector(".sun");
    if (state.phase !== "question" || !face) return;
    const left = Math.max(0, state.left - (state.running ? past : 0));
    const whole = Math.ceil(left);
    const waiting = !state.running && left >= state.seconds;
    const text = !left ? "Time" : !state.running && !waiting ? "Paused" : String(whole);
    const digits = face.querySelector("strong");
    if (digits.textContent !== text) {
      digits.textContent = text;
      face.classList.toggle("words", text === "Time" || text === "Paused");
      face.classList.toggle("late", state.running && whole <= 10 && whole > 0);
      face.classList.remove("beat");
      if (whole <= 5 && whole > 0) { void face.offsetWidth; face.classList.add("beat"); if (state.running) sound("tick"); }
    }
    const lit = Math.ceil(Math.min(1, left / state.seconds) * RAYS);
    face.querySelectorAll("line").forEach((ray, i) => ray.classList.toggle("out", i < RAYS - lit));
  }

  function hear(next) {
    if (!code || !state) return;
    if (next.phase === state.phase && next.round === state.round && next.phase === "question") {
      const added = next.found.slice(state.found.length);
      if (added.length) sound(added.some((f) => f.tier >= 4) ? "rare" : "right");
      if (next.running && !state.running && state.left >= state.seconds) sound("start");
    }
    if (next.phase === "miracle" && next.step === 3 && state.step !== 3) sound("finish");
  }

  function show(next) {
    if (!next || next.v !== 1) return;
    told = true;
    const first = !state;
    hear(next);
    document.body.classList.toggle("black", next.phase === "black");
    document.body.classList.toggle("begun", next.phase !== "welcome");
    if (next.phase === "black" || !VIEWS[next.phase]) return;
    state = next;
    came = performance.now();
    // What makes it a different picture, rather than the same one with new numbers.
    const now = JSON.stringify([next.phase, next.round, next.step, next.questionId, next.sides?.map((s) => s.name), ...(next.phase === "welcome" ? [next.church, next.join?.code, typeof next.startsIn] : []),
      ...(next.phase === "closing" ? [next.closing] : []), ...(["reveal", "total"].includes(next.phase) ? [next.fed, next.unsaid] : [])]);
    const fresh = now !== key;
    if (fresh) {
      if (next.phase === "welcome" && !key.startsWith('["welcome"')) opened = performance.now();
      key = now;
      build(next.phase, VIEWS[next.phase](next));
    }
    if (next.phase === "question") drawWall(next, fresh);
    // The verse is read before anyone new is fed; then the last of the hillside fills.
    hill(next, first);
    baskets(next, first);
    gather(first);
    if (fresh && next.phase === "miracle" && next.step === 3) crowd.celebrate?.();
    clock();
    loose();
  }

  // ---------------------------------------------------------------- Opened on its own
  function alone(message = "") {
    build("alone", `
      <h1>This is the big screen.</h1>
      <p class="lead">It is opened from the leader's page, which runs the game. <a href="church.html">Open the leader's page</a>.</p>
      <form hidden><label for="code">Or follow a game running on another computer. Type its four-letter code.</label>
        <div class="entry"><input type="text" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false"><button>Follow</button></div></form>
      <p class="lead" id="trouble" role="status">${escape(message)}</p>`);
    const form = view.querySelector("form");
    form.addEventListener("submit", (e) => { e.preventDefault(); const typed = form.querySelector("input").value.trim(); if (typed) location.search = `?room=${encodeURIComponent(typed.toUpperCase())}`; });
    globalThis.LF_RELAY?.available().then((yes) => { form.hidden = !yes; fit(); });
  }

  // ---------------------------------------------------------------- Who it listens to
  if (leader && !code) {
    // `empty` asks for the picture again, for example after this window was reloaded.
    const hello = () => { try { leader.postMessage({ loaves: "ready", framed, empty: !told }, "*"); } catch { /* the leader's page has gone */ } };
    window.addEventListener("message", (e) => {
      if (e.source !== leader || !e.data || typeof e.data.loaves !== "object") return;
      show(e.data.loaves);
    });
    hello();
    // Saying hello now and then lets the leader's page find this window again after a reload.
    setInterval(hello, 1500);
    setTimeout(() => { if (!told) alone(); }, 2500);
  } else if (code) {
    alone("Connecting to the game.");
    const follow = () => globalThis.LF_RELAY.watch(code, { onState: show, onTrouble(message) { const el = view?.querySelector("#trouble"); if (el && message) { el.textContent = message; fit(); } } });
    if (globalThis.LF_RELAY) follow(); else alone("Following a game needs the game's own address, not a double-clicked file.");
  } else alone();

  // ---------------------------------------------------------------- The window itself
  const full = () => Boolean(document.fullscreenElement) || window.innerHeight >= screen.height - 2;
  /** The hint about filling the screen goes as soon as it is full or the game has begun. */
  function loose() { document.body.classList.toggle("loose", !framed && Boolean(state) && state.phase === "welcome" && !full()); }
  if (!framed) {
    document.addEventListener("click", (e) => { if (state && !e.target.closest("a, button, input") && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); });
    document.addEventListener("fullscreenchange", loose);
    let resting;
    document.addEventListener("pointermove", () => { document.body.classList.remove("still"); clearTimeout(resting); resting = setTimeout(() => document.body.classList.add("still"), 2500); });
    // A presentation clicker presses keys in whichever window was clicked last, so pass them on to the leader's page.
    document.addEventListener("keydown", (e) => {
      // Many clickers send F5 to start a slide show. Here that would throw the picture away and leave full screen.
      if (e.key === "F5" && !e.ctrlKey && (leader || code)) return e.preventDefault();
      if (!leader || e.ctrlKey || e.altKey || e.metaKey || !["PageDown", "PageUp", "ArrowRight", "ArrowLeft", ".", "b", "B"].includes(e.key)) return;
      e.preventDefault();
      if (!e.repeat) leader.postMessage({ loaves: "key", key: e.key }, "*");
    });
  }
  // A computer that only follows the game has nobody touching it, so it must not fall asleep.
  async function awake() { try { if (code && document.visibilityState === "visible") await navigator.wakeLock?.request("screen"); } catch { /* not allowed here, which is fine */ } }
  awake();
  document.addEventListener("visibilitychange", awake);
  new ResizeObserver(() => { const wall = view?.querySelector(".wall"); if (wall) delete wall.dataset.w; fit(); loose(); }).observe(document.documentElement);
  document.fonts?.ready.then(() => { const wall = view?.querySelector(".wall"); if (wall) delete wall.dataset.w; fit(); });
  setInterval(clock, 200);
})();

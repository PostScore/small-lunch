// The phone page in church mode: join with four letters, answer along with the room, and keep the verse.
(() => {
  const G = globalThis.LF;
  const { escape } = globalThis.LF_PAGE;
  const relay = globalThis.LF_RELAY;
  const panel = document.getElementById("panel");
  const trouble = document.getElementById("trouble");
  const live = document.getElementById("say");
  const number = (n) => Math.round(Number(n) || 0).toLocaleString("en-US");

  // This room only, on this phone only, and gone when the tab is closed. If saving is blocked it lasts until a reload.
  const me = {
    get() { try { return JSON.parse(sessionStorage.getItem("loaves.phone") ?? "null"); } catch { return null; } },
    save() { try { sessionStorage.setItem("loaves.phone", JSON.stringify(seat)); } catch { /* kept until reload */ } },
  };
  const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  const tidyCode = (text) => String(text ?? "").toUpperCase().replace(/[^A-Z]/g, "");

  let seat = null;      // { code, player, side, round, mine: [{ name, tier, sent }], closing }
  let line = null;      // the open connection
  let state = null, ends = 0, startsAt = 0, showing = "", box = null, warned = false, took = false;

  function say(text) { live.textContent = ""; setTimeout(() => { live.textContent = text; }, 50); }

  function show(key, html) {
    if (showing === key) return false;
    showing = key;
    box = null;
    panel.classList.remove("late");
    document.body.classList.toggle("answering", key.startsWith("question"));
    panel.innerHTML = html;
    window.scrollTo(0, 0);
    return true;
  }

  // ---------------------------------------------------------------- Joining

  function askForCode(message = "", typed = "") {
    line?.close();
    line = null;
    state = null;
    trouble.textContent = "";
    showing = "";
    show("code", `
      <h1>Join in</h1>
      <p>Type the four letters on the big screen. No name needed.</p>
      <form autocomplete="off">
        <label for="letters">Room letters</label>
        <div class="entry"><input type="text" id="letters" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="12" aria-describedby="note" value="${escape(typed)}"></div>
        <p class="note" id="note" role="alert"></p>
        <button class="wide">Join</button>
      </form>`);
    const input = panel.querySelector("#letters");
    const note = panel.querySelector("#note");
    panel.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = tidyCode(input.value);
      if (code.length === 4) return join(code);
      note.textContent = "The code is four letters, with no numbers.";
      input.focus();
    });
    // Filled in afterwards so screen readers announce it.
    if (message) setTimeout(() => { note.textContent = message; }, 50);
    if (matchMedia("(pointer: fine)").matches) input.focus();
  }

  function join(code) {
    if (seat?.code !== code) seat = { code, player: randomId(), side: null, round: null, mine: [], closing: null };
    me.save();
    history.replaceState(null, "", `/join?room=${code}`);
    show(`joining ${code}`, "<h2>Joining</h2><p>One moment.</p>");
    line?.close();
    line = relay.watch(code, {
      player: seat.player,
      onOpen() { if (!state) waiting(); },
      onState: take,
      onTrouble(message, over) {
        if (!over) { trouble.textContent = message; return; }
        trouble.textContent = "";
        line = null;
        if (seat.closing) return closing(seat.closing);
        const { code: typed } = seat;
        seat = null;
        me.save();
        history.replaceState(null, "", "/join");
        if (over === "refused") askForCode(message, typed);
        else finished(message, over === "moved" ? "Carry on there. You can close this one." : "Thank you for helping. You can close this page.");
      },
    });
  }

  function finished(message, text) {
    show("finished", `<h2>${escape(message)}</h2><p>${escape(text)}</p><button class="plain" id="other">Join another room</button>`);
    panel.querySelector("#other").addEventListener("click", () => askForCode());
    say(message);
  }

  // ---------------------------------------------------------------- Following the big screen

  function take(next) {
    state = next;
    ends = Date.now() + (Number(next.left) || 0) * 1000;
    startsAt = typeof next.startsIn === "number" && next.startsIn > 0 ? Date.now() + next.startsIn * 1000 : 0;
    // A new question starts a new list, and so does a second service in the same room.
    const round = next.phase === "welcome" ? null : next.phase === "question" ? `${next.round} ${next.questionId}` : seat.round;
    if (round !== seat.round) { Object.assign(seat, { round, mine: [], closing: null }); me.save(); }
    draw();
  }

  const sides = () => (Array.isArray(state?.sides) && state.sides.length === 2 ? state.sides : null);
  const church = () => (state?.church ? `<p class="where">${escape(state.church)}</p>` : "");

  function draw() {
    const { phase } = state;
    if (phase === "closing" && state.closing) return closing(state.closing);
    if (sides() && seat.side === null && (phase === "welcome" || phase === "question" || phase === "reveal")) return chooseSide();
    if (phase === "question") return question();
    if (phase === "reveal") return between();
    if (phase === "total") return lookUp("total", `The room brought enough for ${number(state.fed)}`, "See it on the big screen.");
    if (phase === "miracle") return lookUp("miracle", "Look up at the screen", "Watch what happens next.");
    if (phase === "black") return lookUp("black", "Look up", "This page carries on when the game does.");
    waiting();
  }

  function lookUp(key, title, text) {
    if (show(`${key} ${title}`, `<h2>${escape(title)}</h2><p>${escape(text)}</p>`)) say(`${title}. ${text}`);
  }

  function chooseSide() {
    const [left, right] = sides();
    if (!show(`side ${left.name} ${right.name}`, `
      ${church()}
      <h2>Which side of the room are you on?</h2>
      <div class="sides"><button data-side="0">${escape(left.name)}</button><button data-side="1">${escape(right.name)}</button></div>`)) return;
    say("Which side of the room are you on?");
    for (const button of panel.querySelectorAll("[data-side]")) {
      button.addEventListener("click", () => { seat.side = Number(button.dataset.side); me.save(); draw(); });
    }
  }

  const sideLine = () => (sides() && seat.side !== null ? `<p>You're with ${escape(sides()[seat.side].name)}. <button class="plain" id="swap">Change side</button></p>` : "");
  const canSwap = () => panel.querySelector("#swap")?.addEventListener("click", () => { seat.side = null; me.save(); draw(); });

  function waiting() {
    if (show(`waiting ${state?.church} ${seat.side} ${sides()?.map((s) => s.name)} ${startsAt > 0}`, `
      ${church()}
      <h1>You're in</h1>
      <p>Look up at the big screen. When a question starts, you can answer it here.</p>
      ${startsAt ? '<p class="where">Starting in <span class="left"></span></p>' : ""}
      ${sideLine()}
      <p class="quiet">Room ${escape(seat.code)}. <button class="plain" id="other">Use a different code</button></p>`)) {
      say("You're in. When a question starts, you can answer it here.");
      canSwap();
      panel.querySelector("#other").addEventListener("click", () => { seat = null; me.save(); history.replaceState(null, "", "/join"); askForCode(); });
    }
    tick();
  }

  // ---------------------------------------------------------------- A question

  const timed = () => Number(state.seconds) > 0;
  const remaining = () => (state.running ? Math.max(0, (ends - Date.now()) / 1000) : Number(state.left) || 0);

  function question() {
    const q = G.questions.find((x) => x.id === state.questionId);
    if (show(`question ${state.round} ${state.questionId}`, `
      <div class="top"><span>Round ${escape(state.round)} of ${escape(state.rounds)}</span><span class="left" role="timer"></span></div>
      ${timed() ? '<div class="clock" aria-hidden="true"><i></i></div>' : ""}
      <h2>${escape(state.prompt)}</h2>
      ${state.hint ? `<p class="quiet">${escape(state.hint)}</p>` : ""}
      ${q ? '<div id="box"></div><p id="off" hidden>The leader has turned off answers from phones. Call yours out instead.</p>' : "<p>Say your answers out loud for this one.</p>"}
      <ul class="mine" aria-label="Your answers" hidden></ul>`)) {
      say(`${state.prompt}. ${state.hint ?? ""}`);
      if (q) {
        box = globalThis.LF_answerBox(panel.querySelector("#box"), { question: q, button: "Send", placeholder: "Type an answer", exact: true, onAnswer: found });
        box.focus();
      }
    }
    list();
    tick();
  }

  function found(answer) {
    if (seat.mine.some((m) => m.name === answer.name)) return box?.say(`You already have ${answer.name}. Try another.`);
    const entry = { name: answer.name, tier: answer.tier };
    seat.mine.unshift(entry);
    me.save();
    list();
    box?.say(`${answer.name} is in. Got another?`, true);
    line?.answer({ round: state.round, text: answer.name, side: sides() ? seat.side : null }).then((sent) => {
      entry.sent = sent;
      me.save();
      list();
    });
  }

  function others(entry) {
    if (entry.sent === false) return "This one didn't reach the room";
    const said = (state.found ?? []).filter((f) => f.name === entry.name).reduce((sum, f) => sum + (Number(f.count) || 0), 0);
    if (!said) return entry.sent ? "Sent" : "Sending";
    return said === 1 ? "Only you so far" : said === 2 ? "1 other person said it" : `${number(said - 1)} others said it`;
  }

  function list() {
    const ul = panel.querySelector(".mine");
    if (!ul) return;
    ul.hidden = seat.mine.length === 0;
    const html = seat.mine.map((m) => `<li><strong>${escape(m.name)}</strong><span>${G.RARITY[m.tier]}. ${others(m)}</span></li>`).join("");
    if (ul.shown !== html) { ul.shown = html; ul.innerHTML = html; }
  }

  function tick() {
    if (!state) return;
    const left = panel.querySelector(".left");
    if (state.phase !== "question") {
      if (left) { const s = Math.max(0, Math.ceil((startsAt - Date.now()) / 1000)); left.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "a moment"; }
      return;
    }
    if (!left) return;
    const seconds = remaining();
    const over = timed() && seconds <= 0;
    const held = timed() && !state.running && !over;
    // The leader can stop answers from phones without stopping the game.
    const off = state.phones === false;
    if (seconds > 1) took = false;
    if (seconds > 12) warned = false;
    // Whatever is already typed when time runs out still counts, if it is right.
    if (timed() && state.running && seconds <= 0.4 && !took && box && !off) {
      took = true;
      const last = box.read();
      if (last && !seat.mine.some((m) => m.name === last.name)) { box.clear(); found(last); }
    }
    const shut = over || held || off;
    const why = panel.querySelector("#off");
    if (why && why.hidden === off) { why.hidden = !off; box?.say(""); say(off ? why.textContent : "You can answer here again."); }
    if (box && box.input.disabled !== shut) {
      box.lock(shut);
      if (!shut) box.focus();
    }
    const text = !timed() ? "" : over ? "Time's up" : held ? (state.clock === "paused" ? "Paused" : "Get ready") : `${Math.ceil(seconds)}`;
    if (left.textContent !== text) left.textContent = text;
    if (!timed()) return;
    panel.querySelector(".clock i").style.transform = `scaleX(${Math.min(1, seconds / Number(state.seconds))})`;
    panel.classList.toggle("late", state.running && seconds < 6);
    if (state.running && seconds < 10.5 && seconds > 5 && !warned) { warned = true; say("Ten seconds left"); }
  }

  // ---------------------------------------------------------------- Between rounds and at the end

  function between() {
    const fed = `${number(state.fed)} of 5,000 fed so far`;
    if (show(`between ${state.round} ${seat.side}`, `
      ${church()}
      <h2>Look up at the screen</h2>
      <p id="fed">${fed}</p>
      ${seat.mine.length ? '<h3>What you brought</h3><ul class="mine"></ul>' : ""}
      ${sideLine()}`)) { say(`Look up at the screen. ${fed}.`); canSwap(); }
    panel.querySelector("#fed").textContent = fed;
    list();
  }

  function closing(end) {
    if (JSON.stringify(seat.closing) !== JSON.stringify(end)) { seat.closing = end; me.save(); }
    const link = /^https?:\/\//i.test(end.cause?.url ?? "") ? end.cause : null;
    if (!show(`closing ${JSON.stringify(end)}`, `
      ${church()}
      <h2 class="unseen">To keep</h2>
      ${end.text || end.ref ? `<blockquote>${escape(end.text ?? "")}<cite>${escape(end.ref ?? "")}</cite></blockquote>` : ""}
      ${end.bridge ? `<p>${escape(end.bridge)}</p>` : ""}
      ${end.custom ? `<p>${escape(end.custom)}</p>` : ""}
      ${end.ask ? `<section class="keep"><h3>A question to keep</h3><p>${escape(end.ask)}</p></section>` : ""}
      <button class="wide" id="copy">Copy the verse and question</button>
      <p class="note" id="note" role="status"></p>
      ${link ? `<p>${escape(link.name)}: <a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">open their website</a></p>` : ""}`)) return;
    say(`${end.text ?? ""} ${end.ref ?? ""}. ${end.ask ?? ""}`);
    panel.querySelector("#copy").addEventListener("click", async () => {
      const note = panel.querySelector("#note");
      const done = await copy([`${end.text ?? ""}\n${end.ref ?? ""}`, end.ask].filter(Boolean).join("\n\n"));
      note.classList.toggle("good", done);
      note.textContent = done ? "Copied. Paste it anywhere you like." : "Your phone blocked copying. Try a screenshot instead.";
    });
  }

  // Phones only allow the newer way of copying on secure sites, and a church computer on Wi-Fi is not one.
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* the older way */ }
    const area = document.createElement("textarea");
    area.value = text;
    area.className = "copy-text";
    area.readOnly = true;
    document.body.append(area);
    area.select();
    area.setSelectionRange(0, text.length);
    let done = false;
    try { done = document.execCommand("copy"); } catch { /* told to take a screenshot */ }
    area.remove();
    panel.querySelector("#copy")?.focus({ preventScroll: true });
    return done;
  }

  setInterval(tick, 200);
  const asked = tidyCode(new URLSearchParams(location.search).get("room"));
  const before = me.get();
  if (before?.code && before.player && (!asked || asked === before.code)) { seat = before; join(before.code); }
  else if (asked.length === 4) join(asked);
  else askForCode(asked ? "The code is four letters. Check the big screen." : "", asked);
})();

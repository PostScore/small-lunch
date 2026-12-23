// The leader's page: setting up, running the game, and the run sheet. The rules are in gather.js.
// This page owns the game. It tells the big screen, its own preview and phones what to show.
(() => {
  const G = globalThis.LF, R = globalThis.LF_GATHER;
  // If part of the game did not arrive, one reload usually mends it. A game under way is saved, so nothing is lost.
  if (!G?.questions || !R || !globalThis.LF_PAGE || !globalThis.LF_answerBox) {
    let tried = true;
    try { tried = Boolean(sessionStorage.getItem("loaves.again")); sessionStorage.setItem("loaves.again", "1"); } catch { /* ask instead */ }
    if (!tried) return void location.reload();
    document.getElementById("plan").innerHTML = '<h1>Part of the game didn\'t load</h1><p class="intro">Reload this page to try again. If you were in the middle of a game, it is saved.</p><p class="row"><button type="button" id="again">Reload</button></p>';
    document.getElementById("screen").hidden = true;
    document.getElementById("again").addEventListener("click", () => location.reload());
    return;
  }
  try { sessionStorage.removeItem("loaves.again"); } catch { /* nothing to clear */ }
  const { escape, store, settings, verse } = globalThis.LF_PAGE;
  const $ = (id) => document.getElementById(id);
  const number = (n) => Math.round(n).toLocaleString("en-US");
  const question = (id) => G.questions.find((q) => q.id === id);
  const themes = globalThis.LF_THEMES ?? [];
  const sound = (name) => { if (!muted) globalThis.LF_SOUNDS?.play(name); };
  const tell = (text) => { $("tell").textContent = text; };

  // ================================================================ The setup
  const DEFAULTS = {
    church: "", topic: "", who: "everyone", length: 5, phones: false, sides: false, names: ["Left side", "Right side"], starts: "",
    miracle: true, auto: true, ownEnding: false, ownWords: null, closing: null, hasCause: false, cause: { name: "", url: "" }, questions: [], picked: [],
  };
  let setup = { ...DEFAULTS, ...store.get("church.setup") };
  setup.questions = setup.questions.filter(question);
  let moved = [];            // questions the leader swapped away from, so they do not come straight back
  let looking = { at: "welcome", round: 0, page: 0 };
  let phonesReady = false;
  const onWeb = location.protocol === "https:"; // a plain website, with no server behind it for phones
  const seed = () => Math.floor(Math.random() * 1e9);
  const plan = () => R.LENGTHS[setup.length] ?? R.LENGTHS[5];

  function choose(fresh) {
    const { rounds } = plan();
    const keep = Array.from({ length: Math.max(rounds, setup.picked.length ? setup.questions.length : 0) }, (_, i) => (setup.picked.includes(setup.questions[i]) ? setup.questions[i] : null));
    // Hand-picked questions stay, even when there are more of them than the time suggests.
    const want = Math.max(rounds, setup.questions.filter((id) => setup.picked.includes(id)).length);
    const held = keep.slice(0, want);
    for (const id of keep.slice(want)) if (id) held[held.indexOf(null)] = id;
    if (fresh) moved = [...new Set([...moved, ...setup.questions])].slice(-60);
    setup.questions = R.suggest({ topic: setup.topic, who: setup.who, rounds: want, seed: seed(), keep: held, avoid: fresh ? moved : [] });
    setup.picked = setup.picked.filter((id) => setup.questions.includes(id));
  }
  const OURS = "From the King James Version. Paste your church's own version over it if you like.";
  const PASTE = "We don't have the words for this one, so the big screen will show just the reference. To show the words too, paste them above.";
  /** Puts the right words under the closing reference: the leader's own, the game's, or none. Never the last reference's. */
  function fillWords(found = "") {
    const { ref } = setup.closing, { text, from, spare } = R.closingWords(ref, setup.ownWords, found);
    setup.closing.text = text;
    $("verse-text").value = text;
    $("verse-note").textContent = !ref ? "" : from === "game" ? OURS : from ? "" : R.readPassage(ref) ? PASTE : "Type a reference, such as Psalm 23:1.";
    $("same-words").hidden = Boolean(from) || !spare;
  }
  async function suggestEnding() {
    if (setup.ownEnding && setup.closing) return;
    const c = R.closingFor(setup.topic, setup.questions, setup.miracle);
    const text = c.text || await verse(c.ref);
    if (setup.ownEnding) return;
    setup.closing = { ref: c.ref, text, bridge: c.bridge, ask: c.ask, custom: setup.closing?.custom ?? "" };
    fillWords(text);
    fillEnding();
    saved();
  }

  /** When the welcome screen should reach zero, or null when no time is set or it has gone. */
  function startsAt() {
    const [h, m] = setup.starts.split(":").map(Number);
    if (!setup.starts || Number.isNaN(h + m)) return null;
    const at = new Date();
    at.setHours(h, m, 0, 0);
    return at.getTime() > Date.now() ? at.getTime() : null;
  }
  const sessionSetup = () => ({
    church: setup.church, questions: setup.questions, seconds: plan().seconds, who: setup.who, miracle: setup.miracle, auto: setup.auto,
    sides: setup.sides ? setup.names : null, startsAt: startsAt(), closing: setup.closing ?? {}, cause: setup.hasCause ? setup.cause : null,
  });

  const radios = (name, options, value) => options.map(([key, label, small]) => `<label><input type="radio" name="${name}" value="${key}" ${String(value) === String(key) ? "checked" : ""}><span>${escape(label)}</span>${small ? `<small>${escape(small)}</small>` : ""}</label>`).join("");

  function fillSetup() {
    $("church").value = setup.church;
    $("length").innerHTML = radios("length", [[3, "3 minutes", "1 question"], [5, "5 minutes", "3 questions"], [10, "10 minutes", "5 questions"]], setup.length);
    $("who").innerHTML = radios("who", [["everyone", "Everyone", "All ages, visitors too"], ["kids", "Mostly kids", "Well-known stories"], ["well", "Bible regulars", "Harder questions"]], setup.who);
    $("answers").innerHTML = radios("answers", [["call", "Call them out"], ["phones", "Phones too"]], setup.phones ? "phones" : "call");
    $("split").innerHTML = radios("split", [["one", "All together"], ["two", "As two sides"]], setup.sides ? "two" : "one");
    $("theme").innerHTML = `<option value="">A bit of everything</option>${themes.map((t) => `<option value="${t.key}">${escape(t.name)}</option>`).join("")}`;
    const theme = themes.some((t) => t.key === setup.topic);
    $("theme").value = theme ? setup.topic : "";
    $("passage").value = theme ? "" : setup.topic;
    [$("left").value, $("right").value] = setup.names;
    $("starts").value = setup.starts;
    $("miracle").checked = setup.miracle;
    $("auto").checked = setup.auto;
    $("has-cause").checked = setup.hasCause;
    $("cause-name").value = setup.cause.name;
    $("cause-url").value = setup.cause.url;
    fillEnding();
    notes();
  }
  function fillEnding() {
    const c = setup.closing ?? {};
    for (const [id, key] of [["verse", "ref"], ["verse-text", "text"], ["bridge", "bridge"], ["ask", "ask"], ["custom", "custom"]]) if (document.activeElement !== $(id)) $(id).value = c[key] ?? "";
    $("own-ending").hidden = !setup.ownEnding;
  }

  function notes() {
    $("names").hidden = !setup.sides;
    $("auto-row").hidden = !setup.miracle;
    $("cause").hidden = !setup.hasCause;
    $("no-start").hidden = !setup.starts;
    $("starts-note").textContent = !setup.starts ? "Optional. The welcome screen counts down while people find their seats." : startsAt() ? "The welcome screen counts down to this time. You still press the button to begin." : "That time has gone by today, so there won't be a countdown.";
    $("cause-note").textContent = !setup.hasCause ? "Money never goes through this game." : setup.cause.url && !R.link(setup.cause.url) ? "That address doesn't look right. It should look like example.org/give." : "Shown with a code people can scan. Money never goes through this game.";
    $("phones-note").textContent = phonesReady ? (setup.phones ? (relay ? `Room ${relay.code} is still open, so phones that joined stay in.` : "A code appears on the welcome screen. People can still call out answers.") : "Nobody needs a phone or the internet.")
      : onWeb ? "Nobody needs a phone. To let phones join too, use the free " : "Nobody needs a phone or the internet. Phones can join only when you open the game with “Start church mode” in its folder.";
    if (!phonesReady && onWeb) $("phones-note").insertAdjacentHTML("beforeend", '<a href="https://github.com/PostScore/small-lunch/releases/latest" target="_blank" rel="noopener">Windows app</a>.');
    const typed = !themes.some((t) => t.key === setup.topic) && setup.topic.trim();
    const about = R.readTopic(setup.topic);
    const fit = about ? setup.questions.filter((id) => R.relevance(question(id), about) > 0).length : setup.questions.length;
    const label = about?.passage?.label ?? (about?.theme ? about.theme.name : `“${setup.topic.trim()}”`);
    $("topic-note").textContent = !typed && !about ? "" : fit === setup.questions.length ? (typed ? `Every question below touches on ${label}.` : "")
      : fit === 0 ? `There are no questions about ${label} yet, so these are general ones. You can choose your own below.` : `${fit} of these ${fit === 1 ? "touches" : "touch"} on ${label}. The rest are good general ones.`;
    const { seconds } = plan(), rounds = setup.questions.length;
    $("open").textContent = stageWindow && !stageWindow.closed ? "Start on the big screen" : "Open the big screen";
    $("about-time").textContent = `About ${Math.max(1, Math.round(R.minutes({ rounds, seconds, miracle: setup.miracle })))} minutes: ${rounds} ${rounds === 1 ? "question" : "questions"}, ${seconds} seconds each.`;
  }

  function drawQuestions(focus) {
    const last = setup.questions.length - 1;
    $("questions").innerHTML = setup.questions.map((id, i) => {
      const q = question(id), grown = R.grownUp(q, setup.who === "kids" ? "kids" : "everyone").filter(() => setup.who !== "well");
      const never = globalThis.LF_NOT_SUGGESTED?.includes(id);
      return `<li data-i="${i}"><div><strong>${escape(q.prompt)}</strong>
        <span>${q.answers.length} answers, ${R.easyOnes(q)} of them well known${q.hint ? `. ${escape(q.hint)}` : ""}</span>
        ${grown.length || never ? `<span class="warn">${never ? "This one can divide a room, or isn't for children." : `One to know about: “${escape(grown[0])}” counts as an answer.`}</span>` : ""}</div>
        <div class="do"><button type="button" class="soft" data-do="swap" aria-label="Swap question ${i + 1} for another">Swap</button>
        <button type="button" class="icon" data-do="up" aria-label="Move question ${i + 1} earlier" title="Move earlier" ${i ? "" : "disabled"}><svg aria-hidden="true"><use href="#up"/></svg></button>
        <button type="button" class="icon" data-do="down" aria-label="Move question ${i + 1} later" title="Move later" ${i < last ? "" : "disabled"}><svg aria-hidden="true"><use href="#down"/></svg></button>
        <button type="button" class="icon" data-do="away" aria-label="Remove question ${i + 1}" title="Remove" ${last ? "" : "disabled"}><svg aria-hidden="true"><use href="#away"/></svg></button></div></li>`;
    }).join("");
    $("add").disabled = setup.questions.length >= R.MOST_ROUNDS;
    $("questions-note").textContent = setup.questions.length >= R.MOST_ROUNDS ? `${R.MOST_ROUNDS} questions is the most for one game.` : "";
    if (focus) ($("questions").querySelector(focus) ?? $("questions").querySelector("button"))?.focus();
  }

  /** The whole thing in order, so a leader can see what they are about to start. */
  function drawOrder() {
    const stops = ["Welcome", ...setup.questions.map((id) => question(id).prompt), "What we brought", ...(setup.miracle ? ["The miracle, John 6:11"] : []), `Closing${setup.closing?.ref ? `: ${setup.closing.ref}` : ""}`];
    $("order").innerHTML = stops.map((stop) => `<li title="${escape(stop)}">${escape(stop)}</li>`).join("");
  }
  const saved = () => store.set("church.setup", setup);
  function changed({ again = false, ending = true } = {}) {
    if (again) choose(false);
    if (again) drawQuestions();
    notes();
    saved();
    if (ending) suggestEnding().then(show);
    show();
  }

  // Typing in one part of the setup shows that part on the preview.
  function look(at, round = 0, page = 0) {
    if (looking.at === at && looking.round === round && looking.page === page) return;
    looking = { at, round, page };
    show();
  }
  function rehearsal() {
    const s = R.create(sessionSetup(), Date.now());
    if (looking.at === "question") Object.assign(s, { phase: "question", round: Math.min(looking.round, s.rounds.length - 1), left: s.seconds });
    if (looking.at === "closing") Object.assign(s, { phase: "closing", step: looking.page });
    return R.stateOf(s, Date.now());
  }

  $("choices").addEventListener("submit", (e) => e.preventDefault());
  $("choices").addEventListener("change", (e) => {
    const { name, value } = e.target;
    if (name === "length") { setup.length = Number(value); changed({ again: true }); }
    else if (name === "who") { setup.who = value; changed({ again: true }); }
    else if (name === "answers") { setup.phones = value === "phones"; if (!setup.phones) closeRoom(); changed({ ending: false }); }
    else if (name === "split") { setup.sides = value === "two"; changed({ ending: false }); }
  });
  const on = (id, event, work) => $(id).addEventListener(event, work);
  on("church", "input", () => { setup.church = $("church").value; changed({ ending: false }); });
  on("theme", "change", () => { setup.topic = $("theme").value; $("passage").value = ""; changed({ again: true }); });
  let typing;
  on("passage", "input", () => {
    clearTimeout(typing);
    typing = setTimeout(() => { setup.topic = $("passage").value.trim(); $("theme").value = ""; changed({ again: true }); }, 450);
  });
  for (const [id, i] of [["left", 0], ["right", 1]]) on(id, "input", () => { setup.names = setup.names.with?.(i, $(id).value) ?? setup.names.map((n, j) => (j === i ? $(id).value : n)); changed({ ending: false }); });
  on("starts", "input", () => { setup.starts = $("starts").value; changed({ ending: false }); });
  on("no-start", "click", () => { setup.starts = $("starts").value = ""; changed({ ending: false }); $("starts").focus(); });
  on("miracle", "change", () => { setup.miracle = $("miracle").checked; changed(); });
  on("auto", "change", () => { setup.auto = $("auto").checked; saved(); });
  on("has-cause", "change", () => { setup.hasCause = $("has-cause").checked; looking = { at: "closing", round: 0, page: 1 }; changed({ ending: false }); if (setup.hasCause) $("cause-name").focus(); });
  for (const [id, key] of [["cause-name", "name"], ["cause-url", "url"]]) on(id, "input", () => { setup.cause = { ...setup.cause, [key]: $(id).value }; changed({ ending: false }); });
  for (const [id, key] of [["verse-text", "text"], ["bridge", "bridge"], ["ask", "ask"], ["custom", "custom"]]) {
    on(id, "input", () => {
      setup.closing = { ...setup.closing, [key]: $(id).value };
      if (key === "text") { setup.ownWords = { for: setup.closing.ref, text: $(id).value }; $("verse-note").textContent = ""; $("same-words").hidden = true; }
      if (key !== "custom") { setup.ownEnding = true; $("own-ending").hidden = false; }
      changed({ ending: false });
    });
  }
  let finding = 0;
  /** Finds the words for the leader's own closing reference. The old ones go at once, before the new ones are looked up. */
  async function findWords() {
    const mine = ++finding, known = R.readPassage(setup.closing.ref);
    fillWords();
    changed({ ending: false });
    const text = known ? await verse(known.label) : "";
    if (mine !== finding || !text) return;
    fillWords(text);
    changed({ ending: false });
  }
  on("verse", "input", () => {
    setup.ownEnding = true;
    $("own-ending").hidden = false;
    setup.closing = { ...setup.closing, ref: $("verse").value.trim() };
    // A suggested lead-in was written for the verse it came with, so it goes when that verse does.
    if ([R.BREAD, ...themes].some((t) => t.bridge === setup.closing.bridge)) setup.closing.bridge = $("bridge").value = "";
    findWords();
  });
  on("same-words", "click", () => { setup.ownWords = { for: setup.closing.ref, text: setup.ownWords.text }; fillWords(); changed({ ending: false }); $("verse-text").focus(); });
  on("own-ending", "click", () => { setup.ownEnding = false; setup.ownWords = null; finding++; suggestEnding().then(show); $("verse").focus(); });
  $("plan").addEventListener("focusin", (e) => {
    const row = e.target.closest("#questions li");
    if (row) look("question", Number(row.dataset.i));
    else if (["verse", "verse-text", "bridge"].includes(e.target.id)) look("closing", 0, 0);
    else if (["ask", "custom", "has-cause", "cause-name", "cause-url"].includes(e.target.id)) look("closing", 0, 1);
    else look("welcome");
  });

  $("questions").addEventListener("click", (e) => {
    const what = e.target.closest("[data-do]")?.dataset.do;
    if (!what) return;
    const i = Number(e.target.closest("li").dataset.i), list = setup.questions;
    if (what === "swap") {
      moved.push(list[i]);
      list[i] = R.swap(list, i, { topic: setup.topic, who: setup.who, seed: seed(), avoid: moved });
      tell(`Question ${i + 1} is now: ${question(list[i]).prompt}`);
    } else if (what === "away") list.splice(i, 1);
    else {
      const to = what === "up" ? i - 1 : i + 1;
      [list[i], list[to]] = [list[to], list[i]];
      // The order is the leader's now, so a later change of topic leaves these alone.
      setup.picked = [...new Set([...setup.picked, list[i], list[to]])];
      drawQuestions(`li[data-i="${to}"] [data-do=${what}]:not(:disabled)`);
    }
    if (what === "swap" || what === "away") drawQuestions(`li[data-i="${Math.min(i, list.length - 1)}"] [data-do=${what}]:not(:disabled)`);
    looking = { at: "question", round: Math.min(i, list.length - 1), page: 0 };
    changed();
  });
  on("reshuffle", "click", () => { setup.picked = []; choose(true); drawQuestions(); changed(); tell("New questions chosen."); });

  // ---------------------------------------------------------------- Picking a question by hand
  function drawPick() {
    const found = R.search($("pick-search").value);
    $("pick-count").textContent = found.length ? `${found.length} ${found.length === 1 ? "question" : "questions"}` : "Nothing fits that. Try one word, a name or a book of the Bible.";
    $("pick-list").innerHTML = found.slice(0, 80).map(({ question: q, note }) => {
      const used = setup.questions.includes(q.id);
      return `<li><button type="button" data-id="${escape(q.id)}" ${used ? "disabled" : ""}><strong>${escape(q.prompt)}</strong><span>${q.answers.length} answers, ${R.easyOnes(q)} of them well known${used ? ". Already in your game" : ""}</span>${note ? ` <span class="warn">${escape(note)}</span>` : ""}</button></li>`;
    }).join("");
  }
  on("add", "click", () => { $("pick-search").value = themes.some((t) => t.key === setup.topic) ? "" : setup.topic; drawPick(); $("pick").showModal(); $("pick-search").select(); });
  on("pick-search", "input", () => { drawPick(); $("pick-list").scrollTop = 0; });
  on("pick-close", "click", () => $("pick").close());
  on("pick", "click", (e) => {
    if (e.target === $("pick")) return $("pick").close();
    const id = e.target.closest("[data-id]")?.dataset.id;
    if (!id) return;
    setup.questions.push(id);
    setup.picked.push(id);
    $("pick").close();
    looking = { at: "question", round: setup.questions.length - 1, page: 0 };
    drawQuestions(`li:last-child [data-do=swap]`);
    changed();
  });

  // ================================================================ Running it
  /** @type {any} */
  let session = null;
  // Quiet unless the game's own sound setting is on, or the leader has chosen here. Their choice is remembered.
  let muted = !(store.get("church.sound") ?? settings().sound);
  globalThis.LF_SOUNDS?.on?.(!muted);
  let solo = false, showRest = false, side = 0, box = null, boxFor = "", stageWindow = null, stageSeen = 0, wasOpen = false;
  // held: the leader has stopped answers from phones. ending: one window has gone black and waits for one more click.
  let relay = null, opening = false, held = false, joined = 0, phoneTrouble = "", stepAt = 0, beatAt = 0, before = null, ending = false, lastTick = -1, shown = null, lock = null;

  // A code nobody can reach would only confuse the room, so it stays off the big screen until phones can get here.
  const reachable = () => Boolean(relay?.code) && !/^https?:\/\/localhost[:/]/.test(relay.url);
  const state = () => (session ? R.stateOf(session, Date.now(), { join: reachable() && !held ? { code: relay.code, url: relay.url, count: joined } : null, sound: !muted, phones: !held }) : rehearsal());
  function show() {
    if (!session) drawOrder();
    const message = { loaves: state() };
    $("preview").contentWindow?.postMessage(message, "*");
    if (!session) return;
    shown = message;
    if (stageWindow && !stageWindow.closed) stageWindow.postMessage(message, "*");
    relay?.push(message.loaves);
  }
  function keep() {
    if (session) store.set("church.session", { data: R.save(session, Date.now()), at: Date.now(), solo, side, held });
  }
  /** After anything changes: tell the screens, save, and redraw. */
  function moveOn() {
    if (!session) return;
    show();
    keep();
    drawDesk();
  }

  window.addEventListener("message", (e) => {
    if (e.source === $("preview").contentWindow) return;
    if (e.origin !== location.origin && !(e.origin === "null" && location.protocol === "file:")) return;
    if (e.data?.loaves === "ready" && e.data.framed === false) {
      // This also finds the big screen again after this page was reloaded.
      const isNew = stageWindow !== e.source || !stageSeen;
      stageWindow = e.source;
      stageSeen = Date.now();
      wasOpen = true;
      // A big screen that was reloaded has nothing to show, so it gets the picture again. Between games it stays dark.
      if (e.data.empty || (session && isNew)) e.source.postMessage(session ? { loaves: state() } : shown ?? { loaves: { v: 1, phase: "black" } }, "*");
      if (session) drawStatus();
    } else if (e.data?.loaves === "key" && e.source === stageWindow && session) press(e.data.key, null, true);
  });
  $("preview").addEventListener("load", () => show());

  function openStage() {
    // Opening it a second time would take it out of full screen.
    if (stageWindow && !stageWindow.closed) return true;
    const w = window.open("stage.html", "loaves-stage", "popup,width=1280,height=720");
    if (!w) return false;
    stageWindow = w;
    stageSeen = 0;
    wasOpen = true;
    blocked = false;
    return true;
  }

  /** With one window there is no side panel, so its buttons move into the bar under the picture. */
  function place() { (solo ? $("desk") : document.querySelector(".running")).append($("switches"), $("leave-row")); }

  function begin({ alone }) {
    if (!setup.questions.length) return;
    session = R.create(sessionSetup(), Date.now());
    solo = alone;
    side = 0;
    held = false;
    before = null;
    enter();
    sound("gather");
  }
  function enter() {
    document.body.className = `leading${solo ? " solo" : ""}`;
    place();
    $("plan").hidden = true;
    $("desk").hidden = false;
    boxFor = "";
    ending = false;
    stepAt = beatAt = Date.now();
    awake();
    size();
    moveOn();
    phonesOn();
    $("desk").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  /** Back to the setup. The phone room stays open unless the game is over. */
  function leave() {
    session = null;
    ending = false;
    store.set("church.session", null);
    awake();
    document.exitFullscreen?.().catch(() => {});
    solo = false;
    document.body.className = "planning";
    place();
    $("desk").hidden = true;
    $("plan").hidden = false;
    $("resume").hidden = true;
    looking = { at: "welcome", round: 0, page: 0 };
    size();
    notes();
    show();
    $("plan").focus({ preventScroll: true });
  }

  on("open", "click", () => {
    $("open-note").textContent = "";
    if (openStage()) begin({ alone: false });
    else $("open-note").textContent = "Your browser blocked the new window. Allow pop-ups for this page and press the button again, or run it in this window.";
  });
  on("here", "click", () => { begin({ alone: true }); document.documentElement.requestFullscreen?.().catch(() => {}); });
  on("leave", "click", () => goSolo(false));
  function goSolo(yes) {
    solo = yes;
    ending = false;
    document.body.classList.toggle("solo", solo);
    place();
    if (!solo) document.exitFullscreen?.().catch(() => {});
    size();
    moveOn();
    if (session.phase === "question") box.focus(); else $("next").focus();
  }

  // ---------------------------------------------------------------- Phones
  async function phonesOn() {
    if (!setup.phones || !phonesReady || relay || opening) return;
    opening = true;
    phoneTrouble = "";
    let waiting = 0, rang = 0;
    const soon = () => { waiting ||= setTimeout(() => { waiting = 0; moveOn(); }, 150); };
    try {
      relay = await globalThis.LF_RELAY.host({
        onAnswer({ player, round, text, side: from }) {
          if (!session || held || session.phase !== "question" || session.clock === "waiting" || Number(round) !== session.round + 1) return;
          const answer = G.match(R.currentQuestion(session), String(text).slice(0, 60));
          // Only a right answer goes any further. Anything else stays on the phone it came from.
          if (!answer) return;
          const result = R.add(session, answer, { side: Number(from) === 1 ? 1 : 0, player: String(player) });
          if (result === "new" && Date.now() - rang > 400) { rang = Date.now(); sound(answer.tier >= 4 ? "rare" : "right"); }
          if (result === "new" || result === "again") soon();
        },
        onCount(n) { joined = n; if (session) { drawStatus(); if (session.phase === "welcome") soon(); } else notes(); },
        onTrouble(message) { phoneTrouble = message; if (session) drawStatus(); },
      });
      if (!setup.phones) closeRoom();
      if (session) moveOn(); else notes();
    } catch (error) { phoneTrouble = error.message; if (session) drawStatus(); } finally { opening = false; }
  }
  function closeRoom() {
    relay?.close();
    relay = null;
    joined = 0;
    phoneTrouble = "";
  }
  on("phone-answers", "click", () => { held = !held; tell(held ? "Answers from phones are off." : "Phones can answer again."); moveOn(); });

  // Keeps the laptop from dimming or sleeping mid-service. The browser drops this whenever the page is hidden.
  async function awake() {
    try {
      if (!session) { await lock?.release(); lock = null; }
      else if (document.visibilityState === "visible" && (!lock || lock.released)) lock = await navigator.wakeLock?.request("screen") ?? null;
    } catch { /* not allowed here, which is fine */ }
  }
  document.addEventListener("visibilitychange", awake);

  // ---------------------------------------------------------------- What the leader sees
  const NEXT = {
    welcome: () => "Show the first question",
    question: () => ({ waiting: "Start the clock", running: "End now", paused: "See how many that fed", over: "See how many that fed" })[session.clock],
    reveal: () => (session.round + 1 < session.rounds.length ? "Next question" : "See what we brought"),
    total: () => (session.miracle ? "Read John 6:11" : "Closing verse"),
    miracle: () => ["Feed everyone", "Bring the baskets", "Last line", "Closing verse"][session.step],
    closing: () => (R.atEnd(session) ? "Finish" : "One more screen"),
  };

  /** Changes words only when they differ, so nothing is announced twice and no button is replaced while it is being pressed. */
  const put = (id, text) => { if ($(id).textContent !== text) $(id).textContent = text; };
  let blocked = false;
  function drawStatus() {
    const open = stageWindow && !stageWindow.closed;
    put("status-text", solo ? "" : open ? (stageSeen ? "The big screen is open." : "Opening the big screen.") : blocked ? "Your browser blocked it. Allow pop-ups for this page." : wasOpen ? "The big screen was closed." : "The big screen isn't open yet.");
    put("reopen", wasOpen ? "Open it again" : "Open it");
    $("reopen").hidden = solo || Boolean(open);
    $("phones").hidden = !setup.phones || (!relay && !phoneTrouble);
    put("phones", `${relay ? `Phones: code ${relay.code}, ${joined} joined. ` : ""}${relay && held ? "Their answers are off. " : ""}${phoneTrouble}`.trim());
    $("phone-answers").hidden = !setup.phones || !relay;
    put("phone-answers", held ? "Let phones answer" : "Stop phone answers");
  }
  on("reopen", "click", () => { blocked = !openStage(); drawStatus(); });

  function drawRail() {
    const { rounds, phase, round } = session;
    const score = R.score(session);
    const stops = [["Welcome", ""], ...rounds.map((r, i) => [`Question ${i + 1}`, r.done || (i === round && r.found.length) ? `${number(score.rounds[i].fed.reduce((a, b) => a + b, 0))} fed` : ""]), ["What we brought", ""], ...(session.miracle ? [["The miracle", ""]] : []), ["Closing verse", ""]];
    const at = phase === "welcome" ? 0 : phase === "question" || phase === "reveal" ? round + 1 : phase === "total" ? rounds.length + 1 : phase === "miracle" ? rounds.length + 2 : stops.length - 1;
    $("rail").innerHTML = stops.map(([name, fed], i) => `<li ${i === at ? 'aria-current="step"' : i < at ? 'class="past"' : ""}><span>${name}</span><span>${fed}</span></li>`).join("");
  }

  function drawDesk() {
    const asking = session.phase === "question";
    const line = R.line(session, { phones: Boolean(relay) && !held });
    if ($("line").textContent !== line) $("line").textContent = line;
    $("ask-area").hidden = !asking;
    $("moment").hidden = asking;
    if (asking) drawAsking(); else drawMoment();
    drawRail();
    drawStatus();
    put("next", ending ? "Back to the setup" : session.black ? "Bring the screen back" : NEXT[session.phase]());
    $("skip").hidden = !asking;
    $("back").disabled = !(ending || session.phase === "welcome" || before || R.back(structuredClone(session)));
    $("back").textContent = ending ? "Bring the screen back" : session.phase === "welcome" ? "Change the setup" : before ? "Go back to the game" : "Back";
    $("finish").disabled = session.phase === "closing";
    $("black").setAttribute("aria-pressed", String(session.black));
    $("mute").textContent = muted ? "Sound is off" : "Sound is on";
    $("mute").title = muted ? "Turn the sound on" : "Turn the sound off";
  }

  function drawAsking() {
    const q = R.currentQuestion(session), round = R.current(session);
    const key = `${session.made}-${session.round}-${q.id}`;
    if (key !== boxFor) {
      boxFor = key;
      showRest = false;
      $("which").textContent = session.rounds.length > 1 ? `Question ${session.round + 1} of ${session.rounds.length}` : "The question";
      $("prompt").textContent = q.prompt;
      $("hint").textContent = q.hint ?? "";
      $("hint").hidden = !q.hint;
      $("anyway").hidden = true;
      box = globalThis.LF_answerBox($("box"), { question: q, onAnswer: add, onMiss: missed, exact: true, label: "Type an answer you hear", button: "Add", placeholder: "Type an answer you hear" });
      box.input.addEventListener("input", () => { $("anyway").hidden = true; });
      $("from").hidden = !session.sides;
      $("side").innerHTML = (session.sides ?? []).map((name, i) => `<label><input type="radio" name="side" value="${i}"><span>${escape(name)} <kbd>${i ? "]" : "["}</kbd></span></label>`).join("");
      $("found").replaceChildren();
      box.focus();
    }
    $("side").querySelectorAll("input").forEach((input, i) => { input.checked = i === side; });
    $("found-title").textContent = round.found.length ? `${round.found.length} found, feeding ${number(R.roundScore(session, session.round).fed.reduce((a, b) => a + b, 0))}` : "Found so far";
    drawFound(round.found);
    const last = R.lastOwn(session);
    $("undo").hidden = !last;
    if (last) {
      $("undo").textContent = "Undo last";
      $("undo").setAttribute("aria-label", `Undo your last answer, ${last.name}`);
    }
    const said = new Set(round.found.map((f) => G.tidy(f.name)));
    const rest = q.answers.filter((a) => !said.has(G.tidy(a.name)));
    $("peek").textContent = showRest ? "Hide them" : `Show all ${rest.length}`;
    $("peek").hidden = !rest.length && !showRest;
    $("peek").setAttribute("aria-expanded", String(showRest));
    $("rest").hidden = !showRest;
    if (showRest) {
      const names = ["", "Well known", "Common", "Less common", "Rare", "Very rare"];
      const html = [1, 2, 3, 4, 5].map((t) => { const some = rest.filter((a) => a.tier === t); return some.length ? `<li class="tier">${names[t]}</li>${some.map((a) => `<li><span>${escape(a.name)}</span><span>${escape(a.ref)}</span></li>`).join("")}` : ""; }).join("") || '<li class="empty">The room found every one.</li>';
      if ($("rest").dataset.html !== html) { $("rest").dataset.html = html; $("rest").innerHTML = html; }
    }
    drawClock();
  }

  let reaching = 0;
  on("found", "pointermove", () => { reaching = Date.now(); });
  /**
   * What is up, newest first, each with a button to take it down. Items are kept rather than redrawn, and while a pointer
   * or the keyboard is among them new ones join at the end, so a button is never swapped for another as it is pressed.
   */
  function drawFound(found) {
    const list = $("found"), words = { 4: "rare", 5: "very rare" };
    const have = new Map([...list.querySelectorAll("[data-name]")].map((li) => [li.dataset.name, li]));
    const names = new Set(found.map((f) => f.name));
    for (const [name, li] of have) if (!names.has(name)) li.remove();
    list.querySelector(".empty")?.remove();
    for (const f of found) {
      if (have.has(f.name)) continue;
      const li = document.createElement("li");
      li.className = `t${f.tier}`;
      li.dataset.name = f.name;
      li.innerHTML = `<span>${escape(f.name)}${f.custom ? " <small>added by you</small>" : words[f.tier] ? ` <small>${words[f.tier]}</small>` : ""}</span><button type="button" class="icon" aria-label="Take down ${escape(f.name)}" title="Take down"><svg aria-hidden="true"><use href="#away"/></svg></button>`;
      have.set(f.name, li);
      list.append(li);
    }
    if (Date.now() - reaching > 1500 && !list.matches(":focus-within")) {
      const wanted = [...found].reverse().map((f) => have.get(f.name));
      if (wanted.some((li, i) => list.children[i] !== li)) list.append(...wanted);
    }
    if (!found.length) list.innerHTML = `<li class="empty">${session.clock === "waiting" ? "The clock starts with your first answer, or when you press the button." : "Nothing yet."}</li>`;
  }
  on("found", "click", (e) => {
    const name = e.target.closest("button")?.closest("li").dataset.name;
    if (!name || !R.undo(session, name)) return;
    box.say(`Took down ${name}.`, true);
    box.focus();
    moveOn();
  });

  function drawClock() {
    if (!session || session.phase !== "question") return;
    const left = Math.ceil(R.left(session, Date.now()));
    $("time").textContent = session.clock === "over" ? "Time" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    document.querySelector(".timer").classList.toggle("late", session.clock === "running" && left <= 10);
    $("pause").textContent = { waiting: "Start", running: "Pause", paused: "Carry on", over: "Pause" }[session.clock];
    $("pause").disabled = session.clock === "over";
    $("stop").disabled = session.clock === "over";
  }

  function drawMoment() {
    const s = session, c = s.closing, at = `${s.phase}${s.step}`;
    const read = (text, ref) => `${text ? `<blockquote>${escape(text)}</blockquote>` : ""}${ref ? `<p class="ref">${escape(ref)}</p>` : ""}`;
    const views = {
      welcome: () => (solo ? "" : `<h1>Put the big screen on the projector</h1>
        <ol class="steps"><li><span><strong>Drag the new window onto the projector.</strong> If you can't see the projector as a second screen, hold the Windows key and press P, then choose Extend. On a Mac, turn off mirroring in Displays.</span></li>
        <li><span><strong>Click anywhere in that window.</strong> It fills the screen. The Esc key brings it back.</span></li>
        <li><span><strong>Come back to this page.</strong> When you are ready, press the yellow button. Until then the room sees the welcome.</span></li></ol>
        <p class="row"><button type="button" class="plain" data-solo>Only one screen? Run it in this window instead</button></p>`),
      reveal() {
        const missed = R.unsaid(s), all = R.allFound(s), q = s.rounds[s.round + 1] && question(s.rounds[s.round + 1].id);
        return `<h1>${missed.length ? "On the screen: answers nobody gave" : all ? "The room found every answer" : "The room found nearly every answer"}</h1>
          ${missed.length ? `<table>${missed.map((a) => `<tr><td>${escape(a.name)}</td><td>${escape(a.ref)}</td></tr>`).join("")}</table>` : ""}
          <p class="help">${q ? `Next up: ${escape(q.prompt.replace(/[.\u2026]$/, ""))}${/[?!\u201d]$/.test(q.prompt) ? "" : "."}` : "That was the last question."} If you missed an answer, press Back to add it.</p>`;
      },
      total: () => `<h1>${number(R.score(s).fed)} of 5,000 fed</h1><p class="help">Give the room a moment with that number.${s.miracle ? " Next comes John 6:11, and then everyone is fed." : ""}</p>`,
      miracle: () => `${s.step === 0 ? `<p class="help">Then read this slowly, and leave a pause after it.</p>${read(R.MIRACLE.text, R.MIRACLE.ref)}` : `<h1>${["", "Everyone on the hillside is fed", "Twelve baskets fill, one by one", "“It was never about having enough.”"][s.step]}</h1>`}
        <p class="help" id="auto-note"></p>${s.step < R.LAST_STAGE ? `<p><button type="button" class="soft" data-auto>${s.auto ? "Hold it here" : "Let it play by itself"}</button></p>` : ""}`,
      closing: () => (s.step === 0 ? `${read(c.text, c.ref)}${c.text || c.ref ? "" : "<h1>The end</h1>"}` : `${c.ask ? `<h1>${escape(c.ask)}</h1>` : ""}${c.custom ? `<blockquote>${escape(c.custom)}</blockquote>` : ""}${c.cause ? `<p>${escape(c.cause.name)}${c.cause.url ? `, ${escape(c.cause.url)}` : ""}</p>` : ""}`)
        + '<p class="help">The screen stays like this for as long as you like. Finish clears it to black and brings you back to the setup.</p>',
    };
    const html = views[s.phase]();
    if ($("moment").dataset.at !== at + html.length || $("moment").dataset.html !== html) { $("moment").dataset.at = at + html.length; $("moment").dataset.html = html; $("moment").innerHTML = html; }
  }
  on("moment", "click", (e) => {
    if (e.target.closest("[data-solo]")) { goSolo(true); document.documentElement.requestFullscreen?.().catch(() => {}); }
    if (e.target.closest("[data-auto]")) { session.auto = !session.auto; stepAt = Date.now(); moveOn(); }
  });

  // ---------------------------------------------------------------- Answers
  function begun() { if (session.clock === "waiting") { R.start(session, Date.now()); sound("start"); } }
  /** Adds an answer from the leader and says what it did. @param {() => string} work returns "new" or "already" */
  function count(answer, work) {
    begun();
    const had = R.score(session).fed;
    const result = work();
    if (result === "already") { box.say(`${answer.name} is already up there.`); return; }
    const fed = R.score(session).fed - had;
    sound(answer.tier >= 4 ? "rare" : "right");
    const rarity = { 3: "Less common", 4: "Rare", 5: "Very rare" }[answer.tier];
    box.say(`${answer.name}. ${rarity ? `${rarity}, and` : "That"} ${fed > 0 ? `feeds ${number(fed)} more` : "fills a basket"}.`, true);
    moveOn();
  }
  function add(answer) {
    count(answer, () => R.add(session, answer, { side }));
    box.focus();
  }
  function missed(typed) {
    sound("no");
    $("anyway").hidden = false;
    $("anyway").innerHTML = `<button type="button" class="soft" id="allow">Count “${escape(typed)}” anyway</button>`;
    $("allow").addEventListener("click", () => {
      $("anyway").innerHTML = `<label for="own">Shown on the big screen as</label><input type="text" id="own" maxlength="60" value="${escape(typed.charAt(0).toUpperCase() + typed.slice(1))}" autocomplete="off"><button type="button" class="soft" id="own-yes">Put it up</button><button type="button" class="plain" id="own-no">Cancel</button>`;
      const own = $("own"), close = () => { $("anyway").hidden = true; box.clear(); box.focus(); };
      own.select();
      const send = () => {
        const text = own.value.trim();
        if (!text) return own.focus();
        close();
        // If it turns out to be an answer the game knows, it counts as that one.
        const known = G.match(R.currentQuestion(session), text);
        count(known ?? { name: text, tier: 3 }, () => (known ? R.add(session, known, { side }) : R.addCustom(session, text, side)));
      };
      $("own-yes").addEventListener("click", send);
      $("own-no").addEventListener("click", close);
      own.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); send(); } if (e.key === "Escape") { e.preventDefault(); close(); } });
    });
  }

  // ---------------------------------------------------------------- Buttons and keys
  /** @param {"on" | "back"} way @param {boolean} careful from a key: never ends or leaves the game, or takes back "Finish now" */
  function go(way, careful = false) {
    if (!session || (careful && way === "back" && !ending && (session.phase === "welcome" || before))) return;
    const now = Date.now();
    if (ending && way === "on") { if (!careful) end(); return; }
    if (session.black) { session.black = ending = false; return moveOn(); }
    if (way === "on" && R.atEnd(session)) {
      if (careful) return;
      if (!solo) return end();
      // With one window the setup would be on the projector, so the screen goes dark first and leaving takes one more click.
      session.black = ending = true;
      return moveOn();
    }
    if (way === "back") {
      if (session.phase === "welcome") return leave();
      if (before) { session = R.restore(before) ?? session; before = null; }
      else if (!R.back(session)) return;
    } else {
      const was = session.clock;
      // Whatever is half typed when the leader moves on still counts, if it is right.
      const typed = session.phase === "question" && was === "over" ? box?.read() : null;
      if (typed) R.add(session, typed, { side });
      R.next(session, now);
      before = null;
      if (session.phase === "question" && was === "waiting" && session.clock === "running") sound("start");
      if (session.phase === "reveal") sound(R.roundScore(session, session.round).baskets ? "basket" : "gather");
      effects();
    }
    stepAt = now;
    moveOn();
    if (session.phase === "question") box.focus();
  }
  let ringing = [];
  function effects() {
    for (const t of ringing.splice(0)) clearTimeout(t);
    if (session.phase !== "miracle") return;
    if (session.step === 1) sound("gather");
    // In time with the baskets on the big screen.
    if (session.step === 2) ringing = Array.from({ length: R.BASKETS }, (_, i) => setTimeout(() => sound("basket"), 700 + (i + 1) * 420));
    if (session.step === 3) sound("finish");
  }
  function end() {
    session.black = true;
    show();
    closeRoom();
    leave();
    tell("The game has finished. The big screen is black.");
  }

  // The second half of a double click never ends the game. And a clicker's keys must not land on the button just pressed.
  on("next", "click", (e) => { go("on", e.detail > 1); if (e.detail && session && session.phase !== "question") $("desk").focus({ preventScroll: true }); });
  on("back", "click", () => go("back"));
  on("skip", "click", () => {
    const list = session.rounds.map((r) => r.id);
    R.skip(session, R.swap(list, session.round, { topic: setup.topic, who: session.who, seed: seed() }));
    moveOn();
    box?.focus();
  });
  on("finish", "click", () => {
    before = R.save(session, Date.now());
    R.finish(session);
    effects();
    moveOn();
  });
  const dark = () => { session.black = !session.black; ending = false; moveOn(); };
  on("black", "click", dark);
  on("mute", "click", () => { muted = !muted; store.set("church.sound", !muted); globalThis.LF_SOUNDS?.on?.(!muted); moveOn(); });
  const typeAgain = (e) => { if (e.detail) box?.focus(); };
  on("pause", "click", (e) => { const now = Date.now(); if (session.clock === "running") R.pause(session, now); else if (session.clock === "waiting") { R.start(session, now); sound("start"); } else R.start(session, now); moveOn(); typeAgain(e); });
  on("more", "click", (e) => { R.more(session, Date.now()); moveOn(); typeAgain(e); });
  on("stop", "click", (e) => { R.stop(session); moveOn(); typeAgain(e); });
  on("undo", "click", () => { const gone = R.undo(session); if (gone) box.say(gone.stays ? `${gone.name} stays up, because someone sent it from a phone.` : `Took back ${gone.name}.`, true); moveOn(); box.focus(); });
  on("peek", "click", () => { showRest = !showRest; drawAsking(); box.focus(); });
  on("side", "change", (e) => { side = Number(e.target.value); keep(); box.focus(); });

  /** A key press, from this window or passed on by the big screen. True when it meant something. */
  function press(key, field, fromStage = false) {
    const writing = Boolean(field?.value);
    if (key === "PageDown") go("on", true);
    else if (key === "PageUp") go("back", true);
    else if ((key === "ArrowRight" || key === "ArrowLeft") && !writing && field?.type !== "radio") go(key === "ArrowRight" ? "on" : "back", true);
    // Clickers send B or a full stop for a black screen. In this window B is the start of Boaz.
    else if ((key === "." && !writing) || (/^b$/i.test(key) && fromStage)) dark();
    else if ((key === "[" || key === "]") && session.sides && session.phase === "question") { side = key === "[" ? 0 : 1; keep(); drawAsking(); }
    else return false;
    return true;
  }
  document.addEventListener("keydown", (e) => {
    if (!session || e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return;
    // Many clickers send F5 to start a slide show. Here that would reload the page.
    if (e.key === "F5") return e.preventDefault();
    const field = e.target.closest?.("input, textarea, select");
    // Typing always goes to the answer box, wherever the last click was. The letter follows the focus.
    if (/^[\p{L}\p{N}]$/u.test(e.key) && session.phase === "question" && (!field || field.type === "radio")) return box?.focus();
    if (e.repeat ? ["PageDown", "PageUp"].includes(e.key) : press(e.key, field)) e.preventDefault();
  });

  // ---------------------------------------------------------------- Time passing
  setInterval(() => {
    if (!session) return;
    const now = Date.now();
    // Nothing moves on behind a black screen: time spent dark does not count.
    if (session.black) stepAt += now - beatAt;
    beatAt = now;
    if (R.tick(session, now)) {
      // A right answer already typed when time runs out still counts.
      const typed = box?.read();
      if (typed) add(typed);
      moveOn();
    }
    if (session.phase === "question") {
      drawClock();
      const left = Math.ceil(R.left(session, now));
      if (session.clock === "running" && left !== lastTick) {
        lastTick = left;
        if (left <= 5) sound("tick");
        if (left % 3 === 0) keep();
      }
    }
    const wait = R.movesIn(session, (now - stepAt) / 1000);
    if (wait === 0) go("on");
    else if ($("auto-note")) $("auto-note").textContent = wait ? `Moves on by itself in ${Math.ceil(wait)}.` : session.step < R.LAST_STAGE ? "Waiting for you." : "Leave this up as long as it needs. Then go on to the closing verse.";
    if (stageWindow?.closed && stageSeen) { stageWindow = null; stageSeen = 0; drawStatus(); }
  }, 200);
  window.addEventListener("pagehide", keep);

  function size() { const w = document.querySelector(".projector").clientWidth; document.documentElement.style.setProperty("--shrink", String(w / 1280)); }
  new ResizeObserver(size).observe(document.querySelector(".projector"));

  // ================================================================ The run sheet
  function drawSheet() {
    const s = R.create(sessionSetup(), Date.now()), c = s.closing;
    const says = (phase, extra = {}) => `<p class="line">${escape(R.line({ ...s, phase, step: 0, clock: "waiting", ...extra }))}</p>`;
    const names = ["", "Well known", "Common", "Less common", "Rare", "Very rare"];
    const who = R.ROOMS[s.who].name.toLowerCase();
    $("sheet").innerHTML = `
      <h1>${escape(s.church || "Small Lunch")}</h1>
      <p class="meta">${s.church ? "Small Lunch. " : ""}About ${Math.round(R.minutes({ rounds: s.rounds.length, seconds: s.seconds, miracle: s.miracle }))} minutes, ${s.rounds.length} ${s.rounds.length === 1 ? "question" : "questions"} of ${s.seconds} seconds, for ${escape(who)}.${s.sides ? ` Two sides: ${escape(s.sides[0])} (left) and ${escape(s.sides[1])} (right).` : ""}${setup.starts ? ` Countdown to ${escape(setup.starts)}.` : ""}</p>
      <section><h2>Welcome</h2>${says("welcome")}<p class="do-now">Press the yellow button, or Page Down on a clicker, to go on. The full stop key turns the screen black.</p></section>
      ${s.rounds.map((r, i) => { const q = question(r.id); return `<section><h2>${s.rounds.length > 1 ? `Question ${i + 1}: ` : ""}${escape(q.prompt)}</h2>${q.hint ? `<p class="meta">${escape(q.hint)}</p>` : ""}${says("question", { round: i })}
        <div class="tiers">${[1, 2, 3, 4, 5].map((t) => { const some = q.answers.filter((a) => a.tier === t); return some.length ? `<p><strong>${names[t]}:</strong> ${some.map((a) => `${escape(a.name)} <small>(${escape(a.ref)})</small>`).join(", ")}</p>` : ""; }).join("")}</div>
        <p class="do-now">Then read out how many that fed, and the few that nobody said.</p></section>`; }).join("")}
      <section><h2>What we brought</h2><p class="do-now">Read the number on the screen and give it a moment.</p>
      ${s.miracle ? `<h2>The miracle</h2>${says("miracle")}<p class="do-now">Then read this slowly, and leave a pause after it.</p><blockquote>${escape(R.MIRACLE.text)}</blockquote><p class="meta">${R.MIRACLE.ref}</p>${[1, 2, 3].map((step) => says("miracle", { step, rounds: s.rounds })).join("")}` : ""}</section>
      <section><h2>Closing verse</h2>${c.text ? `<blockquote>${escape(c.text)}</blockquote>` : ""}<p class="meta">${escape(c.ref)}</p>${c.bridge ? `<p class="line">${escape(c.bridge)}</p>` : ""}
      ${c.ask ? `<p class="do-now"><strong>To talk about:</strong> ${escape(c.ask)}</p>` : ""}${c.custom ? `<p class="do-now"><strong>Message:</strong> ${escape(c.custom)}</p>` : ""}${c.cause ? `<p class="do-now"><strong>Cause:</strong> ${escape(c.cause.name)} ${escape(c.cause.url)}</p>` : ""}</section>`;
  }
  window.addEventListener("beforeprint", drawSheet);
  on("print", "click", () => { drawSheet(); window.print(); });

  // ================================================================ Opening the page
  if (!setup.questions.length) choose(false);
  fillSetup();
  drawQuestions();
  notes();
  saved();
  if (setup.ownEnding && setup.closing) findWords(); else suggestEnding().then(show);
  size();
  globalThis.LF_RELAY?.available().then((yes) => {
    phonesReady = yes;
    if (!yes) setup.phones = false;
    const phones = $("answers").querySelector("[value=phones]");
    phones.disabled = !yes;
    $("answers").querySelector(`[value=${setup.phones ? "phones" : "call"}]`).checked = true;
    notes();
    if (yes && session) phonesOn();
  });
  if (!globalThis.LF_RELAY) $("answers").querySelector("[value=phones]").disabled = true;

  const earlier = store.get("church.session");
  const unfinished = earlier && Date.now() - earlier.at < 12 * 3_600_000 ? R.restore(earlier.data) : null;
  if (unfinished) {
    const ago = Math.round((Date.now() - earlier.at) / 60_000);
    const place = { welcome: "The welcome screen", question: `Question ${unfinished.round + 1} of ${unfinished.rounds.length}`, reveal: `After question ${unfinished.round + 1} of ${unfinished.rounds.length}`, total: "The total", miracle: "The miracle", closing: "The closing verse" }[unfinished.phase];
    $("resume-where").textContent = `${place}, with ${number(R.score(unfinished).fed)} fed, ${ago < 1 ? "just now" : ago === 1 ? "a minute ago" : `${ago} minutes ago`}. The clock will wait for you.`;
    $("resume").hidden = false;
    $("carry-on").focus();
    on("carry-on", "click", () => { session = unfinished; solo = Boolean(earlier.solo); side = earlier.side === 1 ? 1 : 0; held = Boolean(earlier.held); enter(); if (session.phase === "question") box.focus(); });
    on("start-over", "click", () => { store.set("church.session", null); $("resume").hidden = true; $("church").focus(); });
  }
})();

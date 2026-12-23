// Playing: a question, its answer, the leftovers, a theme to practice, and the result at the end.
(() => {
  const G = globalThis.LF, D = globalThis.LF_DAILY, S = globalThis.LF_SHELL;
  const { escape, panel, store, settings, screens, show, say, sound, hillside, lunch, basketRow } = S;
  const charity = globalThis.LF_CHARITY;
  const READING = 3000;
  const count = (n) => n.toLocaleString("en-US");
  const dayNow = () => G.dayNumber(new Date());
  const longDate = (day) => D.dateOf(day, new Date()).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  /* ---- Rounds: seven questions for one day, either today's or an earlier one ---- */
  function openRound({ mode, day }) {
    const round = { mode, ...D.openDay(store.get(mode === "past" ? "pastday" : "today"), day) };
    return { ...round, questions: G.questionsFor(day) };
  }
  function todayRound() {
    const day = dayNow();
    const saved = store.get("today");
    // A day left half finished moves to the past days, where it can be picked up again.
    if (saved?.day < day && saved.mix === G.MIX && saved.results?.length > 0 && saved.results.length < 7 && store.get("pastday")?.day !== saved.day) {
      store.set("pastday", saved);
      store.set("today", null);
    }
    return openRound({ mode: "today", day });
  }
  function save(round) {
    const { mode, day, results, left } = round;
    if (mode === "past") store.set("pastday", { day, mix: G.MIX, results, left });
    // A round that ran past midnight must not replace the new day, if that has already begun in another tab.
    // One saved further ahead than today came from a clock that was wrong, or from the other side of the world.
    else if (day === dayNow() || !(store.get("today")?.day > day)) store.set("today", { day, mix: G.MIX, results, left });
    if (results.length < 7) return;
    const fed = G.summary(results).fed;
    if (mode === "past") {
      const past = store.get("past") ?? {};
      store.set("past", { ...past, [day]: Math.max(fed, past[day] ?? 0) });
    } else {
      store.set("days", { ...store.get("days"), [day]: { fed, baskets: D.baskets(left) } });
      store.set("streak", D.keepStreak(store.get("streak"), day));
    }
  }
  const remember = (question, name, asked) => store.set("met", D.remember(store.get("met"), question.id, name, asked));

  /** Days saved by the first version of the game know nothing of names or totals, so add what they hold. */
  function carryOver() {
    if (!store.get("settings") && store.get("untimed")) globalThis.LF_PAGE.change({ seconds: 0 });
    const saved = store.get("today");
    if (!saved || (store.get("met") && store.get("days")?.[saved.day])) return;
    const round = openRound({ mode: "today", day: saved.day });
    round.results.forEach((r, slot) => { if (r && !store.get("met")?.[round.questions[slot].id]) remember(round.questions[slot], r.name, true); });
    if (round.results.length === 7) store.set("days", { ...store.get("days"), [round.day]: { fed: G.summary(round.results).fed, baskets: D.baskets(round.left) } });
  }

  /* ---- The clock ---- */
  const clockFace = '<p class="time" aria-hidden="true"><span class="clock"><i></i></span><b></b></p>';
  /** Counts down `seconds`, after an optional moment to read. It waits while the page is hidden, so a phone call costs nothing. */
  function startClock(seconds, { reading = false, onEnd }) {
    const bar = panel.querySelector(".clock i"), face = panel.querySelector(".time"), digits = panel.querySelector(".time b");
    const steps = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let left = seconds * 1000, wait = reading ? READING : 0, last = Date.now(), shown = null;
    function tick() {
      const now = Date.now();
      const passed = document.hidden ? 0 : Math.min(Math.max(0, now - last), 1000);
      last = now;
      if (wait > 0) wait -= passed; else left = Math.max(0, left - passed);
      const whole = Math.ceil(left / 1000);
      const share = wait > 0 ? (steps ? 1 : 1 - wait / READING) : (steps ? whole / seconds : left / (seconds * 1000));
      bar.style.transform = `scaleX(${share})`;
      const text = wait > 0 ? "Ready" : String(whole);
      if (text !== shown) {
        digits.textContent = shown = text;
        face.classList.toggle("late", wait <= 0 && whole <= 5);
        if (wait <= 0 && whole <= 5 && whole > 0) sound("tick");
        if (whole === 10 && seconds > 10) say("10 seconds left");
      }
      if (!left) { stop(); onEnd(); }
    }
    const ticking = setInterval(tick, 100);
    const stop = () => clearInterval(ticking);
    tick();
    return { stop, begin: () => { wait = 0; } };
  }

  /* ---- "I think that's right" ---- */
  function keepThought(question, typed) {
    store.set("thoughts", D.keepThought(store.get("thoughts"), { id: question.id, prompt: question.prompt, typed: typed.slice(0, 60) }));
  }
  /** Worth keeping: not when it was probably a slip on the way to a name the game knows. */
  const believable = (verdict, typed) => verdict.verdict === "known" || !verdict.close.length || G.slips(G.tidy(typed), G.tidy(verdict.close[0])) > 2;
  /** A quiet button for an answer that was turned down. */
  function doubt(host, question, typed, after) {
    host.innerHTML = `<button class="plain" type="button">I think “${escape(typed)}” is right</button>`;
    host.firstElementChild.addEventListener("click", () => {
      keepThought(question, typed);
      host.innerHTML = '<p class="quiet" tabindex="-1">Kept on your table, so you can pass it on. Thank you.</p>';
      if (after) after(); else host.firstElementChild.focus({ preventScroll: true });
      say("Kept on your table, so you can pass it on. Thank you.");
    });
  }

  /* ---- One question ---- */
  function question({ q, place, more = "", strip, seconds, onDone }) {
    const before = D.lastTime(store.get("met"), q);
    const again = !before ? "" : before.tier === 5 ? `Last time: ${before.name}, one of the rarest. Another?` : `Last time: ${before.name}. ${{ who: "Someone", where: "Somewhere" }[q.kind] ?? "Something"} rarer?`;
    const misses = [];
    let open = true, clock = null;
    void globalThis.LF_PAGE.verse(q.answers[0].ref); // so the verses are ready for the answer
    show(`
      <div class="topline"><p class="quiet">${escape(place)}${more ? `<span class="extra">, ${escape(more)}</span>` : ""}</p><button class="plain" id="skip">Skip</button></div>
      ${strip}
      ${seconds ? clockFace : ""}
      <h1 class="ask">${escape(q.prompt)}</h1>
      ${q.hint ? `<p class="quiet">${escape(q.hint)}</p>` : ""}
      ${again ? `<p class="again">${escape(again)}</p>` : ""}
      <div id="box"></div>
      <div id="doubt"></div>`, { title: place, still: true, onLeave: () => { open = false; clock?.stop(); } });
    const settle = (answer, typed, why, byClock = false) => {
      if (!open) return;
      open = false;
      clock?.stop();
      // Someone may still be typing when the clock runs out. Their Enter must not skip the answer.
      onDone({ answer, typed, why, typedOn: byClock, misses });
    };
    const box = globalThis.LF_answerBox(panel.querySelector("#box"), {
      question: q, help: settings().help,
      onAnswer: (answer, typed) => settle(answer, typed, ""),
      onMiss: (typed, verdict) => {
        sound("no");
        if (!believable(verdict, typed)) return void (panel.querySelector("#doubt").innerHTML = "");
        misses.push(typed);
        doubt(panel.querySelector("#doubt"), q, typed, () => box.focus());
      },
    });
    S.fit();
    box.focus();
    panel.querySelector("#skip").addEventListener("click", () => settle(null, "", "Skipped"));
    say([place, more, q.prompt, q.hint, again, seconds ? `${seconds} seconds` : ""].filter(Boolean).join(". "));
    if (!seconds) return;
    // A right answer already typed when time runs out still counts.
    clock = startClock(seconds, { reading: true, onEnd: () => settle(box.read(), box.input.value, "Time's up", true) });
    box.input.addEventListener("input", clock.begin, { once: true });
  }

  /* ---- Its answer ---- */
  const HOW_RARE = ["", "A very common answer", "A common answer", "A less common answer", "A rare answer", "A very rare answer, as good as it gets"];
  const refList = (answers) => `<ul class="more">${answers.map((a) => `<li><span>${escape(a.name)}</span><span>${escape(a.ref)}</span></li>`).join("")}</ul>`;

  /** Every accepted answer in a sheet, rarest first. Each one opens to its verse. */
  function allAnswers(q, slot, said) {
    const total = q.answers.length;
    S.openSheet(q.prompt, `<p class="quiet">${total} answers count, rarest first. Open one to read its verse.</p>
      ${D.groups(q).map(({ tier, answers }) => `<h3>${G.RARITY[tier]}<small>feeds ${G.peopleFed(slot, tier)}</small></h3>
        ${answers.map((a) => `<details class="answer"><summary><span>${escape(a.name)}${said.includes(a.name) ? "<small>You said this</small>" : ""}</span><span>${escape(a.ref)}</span></summary><div></div></details>`).join("")}`).join("")}`, (sheet) => {
      const flat = D.groups(q).flatMap((g) => g.answers);
      sheet.querySelectorAll("details").forEach((item, i) => item.addEventListener("toggle", () => {
        const host = item.lastElementChild;
        if (!item.open || host.innerHTML) return;
        host.innerHTML = S.verse(flat[i]);
        void S.fillVerses(host, [flat[i]]);
      }));
    });
  }

  function reveal({ q, slot, answer, typed, why, typedOn, misses, people, strip, next, onNext, onStop }) {
    const known = (ref) => globalThis.LF_VERSES?.[ref] ?? "";
    const shown = answer ?? D.worth([q], [], 1, known)?.answer ?? q.answers.find((a) => a.tier === 5);
    const rarer = q.answers.filter((a) => a !== shown && (answer?.tier === 5 ? a.tier === 5 : a.tier > (answer?.tier ?? 3))).sort((a, b) => b.tier - a.tier).slice(0, 3);
    const otherName = answer && typed && answer.spellings.indexOf(G.tidy(typed)) > 0 && G.slips(G.tidy(typed), answer.spellings[0]) > 2;
    const turned = misses.filter((m, i) => misses.indexOf(m) === i && !(store.get("thoughts") ?? []).some((t) => t.id === q.id && t.typed === m)).slice(-2);
    show(`
      ${strip}
      <h1>${answer ? escape(answer.name) : why}</h1>
      ${answer ? `<p class="lead"><strong>${G.people(people)} fed.</strong> ${HOW_RARE[answer.tier]}.</p>` : `<p class="lead">Nobody new was fed this time. Here is one to remember: <strong>${escape(shown.name)}</strong>.</p>`}
      ${otherName ? `<p class="quiet">You said “${escape(typed)}”, which we list as ${escape(answer.name)}.</p>` : ""}
      ${S.verse(shown)}
      <div class="steps"><button id="next">${next}</button>${onStop ? '<button class="plain" id="stop">Finish here</button>' : ""}</div>
      ${rarer.length ? `<section><h2>${answer?.tier === 5 ? "Others just as rare" : answer ? "Rarer answers" : "Other rare answers"}</h2>${refList(rarer)}</section>` : ""}
      <button class="plain" id="all">See all ${q.answers.length} answers</button>
      ${turned.map((_, i) => `<div class="turned" data-i="${i}"></div>`).join("")}`, { title: answer ? answer.name : why, focus: typedOn ? "h1" : "#next" });
    void S.fillVerses(panel, [shown]);
    turned.forEach((m, i) => doubt(panel.querySelector(`.turned[data-i="${i}"]`), q, m));
    say(`${answer ? `${answer.name}. ${G.people(people)} fed. ${HOW_RARE[answer.tier]}.` : `${why}. Nobody new was fed.`} ${known(shown.ref) ? `${shown.ref}: ${known(shown.ref)}` : ""}`);
    sound(!answer ? "" : answer.tier >= 4 ? "rare" : "right");
    // A second press of Enter, meant for the answer, should not skip past this screen.
    const ready = Date.now() + 350;
    panel.querySelector("#next").addEventListener("click", () => { if (Date.now() > ready) onNext(); });
    panel.querySelector("#stop")?.addEventListener("click", onStop);
    panel.querySelector("#all").addEventListener("click", () => allAnswers(q, slot, answer ? [answer.name] : []));
  }

  /* ---- A day of seven ---- */
  function ask(round) {
    const slot = round.results.length;
    if (slot >= 7) return S.go("results", { mode: round.mode, day: round.day }, { replace: true });
    const q = round.questions[slot];
    hillside.baskets(0);
    hillside.feed(G.summary(round.results).fed, true);
    question({
      q, strip: lunch(round.results, slot), seconds: settings().seconds,
      place: G.kindOf(slot) === "loaf" ? `Loaf ${slot + 1} of 5` : `Fish ${slot - 4} of 2`, more: `feeds up to ${G.peopleFed(slot, 5)}`,
      onDone({ answer, typed, why, typedOn, misses }) {
        // The same day may be open in another tab that is further along. Join it there.
        const elsewhere = openRound(round);
        if (elsewhere.results.length > slot) return ask(elsewhere);
        const people = answer ? G.peopleFed(slot, answer.tier) : 0;
        round.results.push(answer && { name: answer.name, ref: answer.ref, tier: answer.tier, people });
        if (answer) remember(q, answer.name, true);
        save(round);
        const total = G.summary(round.results).fed;
        reveal({
          q, slot, answer, typed, why, typedOn, misses, people, strip: lunch(round.results, -1, slot),
          next: slot === 6 ? "Next: the leftovers" : "Next question", onNext: () => (slot === 6 ? offerLeftovers(round) : ask(round)),
        });
        hillside.feed(total);
        if (total >= G.CROWD) hillside.celebrate();
      },
    });
  }
  screens.play = (data) => ask(data?.mode === "past" ? openRound(data) : todayRound());

  /* ---- The leftovers ---- */
  const gatherTime = () => ({ 0: 0, 45: 90 })[settings().seconds] ?? 60;
  function leftoversOf(round) {
    const q = D.leftovers(round.questions);
    const said = round.results[round.questions.indexOf(q)]?.name;
    return { q, said: said ? [said] : [], places: Math.min(D.BASKETS, q.answers.length - (said ? 1 : 0)) };
  }
  function offerLeftovers(round) {
    const { q, said } = leftoversOf(round);
    const seconds = gatherTime();
    show(`
      <h1>Now for the leftovers</h1>
      <p>After everyone had eaten, the disciples filled twelve baskets with the pieces left over (John 6:13).</p>
      ${basketRow(D.baskets(round.left))}
      <p>Here is one of the seven again: <strong>${escape(q.prompt)}</strong>. Name as many ${said.length ? "more " : ""}as you can${seconds ? ` in ${seconds} seconds` : ", with no clock"}. Each new one fills a basket.</p>
      <div class="steps"><button id="start">Start gathering</button><button class="plain" id="past">Go straight to my result</button></div>
      <p class="quiet">This is a bonus. The number you fed stays as it is.</p>`, { title: "The leftovers" });
    panel.querySelector("#start").addEventListener("click", () => gatherLeftovers(round));
    panel.querySelector("#past").addEventListener("click", () => S.go("results", { mode: round.mode, day: round.day }, { replace: true }));
  }
  function gatherLeftovers(round) {
    const { q, said, places } = leftoversOf(round);
    // Leaving partway keeps what was gathered, and picks it up again here.
    round.left = round.left?.id === q.id && !round.left.done ? round.left : { id: q.id, names: [], done: false };
    hillside.baskets(round.left.names.length);
    sound("start");
    gather({
      q, said, names: round.left.names, places, seconds: gatherTime(), place: (n) => `${n} of 12 baskets`,
      strip: (n) => basketRow(n),
      below: (names) => (names.length ? `<p>${names.map(escape).join(", ")}</p>` : ""),
      onName(name, names) {
        round.left.names = names;
        save(round);
        hillside.baskets(names.length);
        sound("basket");
      },
      onEnd() {
        round.left.done = true;
        save(round);
        S.go("results", { mode: round.mode, day: round.day, fresh: true }, { replace: true });
      },
    });
  }

  /** Naming as many answers to one question as possible. Used for the leftovers and for filling in a list on Your table. */
  function gather({ q, said, names, places, seconds, place, strip, below, onName, onEnd }) {
    let open = true, clock = null;
    void globalThis.LF_PAGE.verse(q.answers[0].ref);
    show(`
      <div class="topline"><p class="quiet" id="place">${place(names.length)}</p><button class="plain" id="done">I'm done</button></div>
      <div id="strip">${strip(names.length)}</div>
      ${seconds ? clockFace : ""}
      <h1 class="ask">${escape(q.prompt)}</h1>
      ${q.hint ? `<p class="quiet">${escape(q.hint)}</p>` : ""}
      ${said.length ? `<p class="quiet">You already said ${escape(said.join(", "))}.</p>` : ""}
      <div id="box"></div>
      <div id="doubt"></div>
      <div id="below">${below(names)}</div>`, { title: place(names.length), still: true, onLeave: () => { open = false; clock?.stop(); } });
    const end = () => { if (!open) return; open = false; clock?.stop(); onEnd(names); };
    const box = globalThis.LF_answerBox(panel.querySelector("#box"), {
      question: q, help: settings().help, button: "Add",
      onAnswer: take,
      onMiss: (typed, verdict) => {
        sound("no");
        if (believable(verdict, typed)) doubt(panel.querySelector("#doubt"), q, typed, () => box.focus()); else panel.querySelector("#doubt").innerHTML = "";
      },
    });
    function take(answer) {
      if (!open) return;
      if (said.includes(answer.name) || names.includes(answer.name)) return box.say(`You already have ${answer.name}. What else?`);
      names = [...names, answer.name];
      remember(q, answer.name, false);
      onName(answer.name, names);
      panel.querySelector("#place").textContent = place(names.length);
      panel.querySelector("#strip").innerHTML = strip(names.length);
      panel.querySelector("#below").innerHTML = below(names);
      panel.querySelector("#doubt").innerHTML = "";
      if (names.length >= places) return end();
      say(`${answer.name}. ${place(names.length)}.`);
      box.focus(); // so a phone keeps its keyboard open after a tap on Add
    }
    S.fit();
    box.focus();
    panel.querySelector("#done").addEventListener("click", end);
    say([q.prompt, q.hint, seconds ? `${seconds} seconds` : ""].filter(Boolean).join(". "));
    if (seconds) clock = startClock(seconds, { onEnd: () => { const last = box.read(); if (last) take(last); end(); } });
  }
  S.gather = gather;

  /* ---- The result ---- */
  function worthRemembering(host, questions, given, seed) {
    void globalThis.LF_PAGE.verse(questions[0].answers[0].ref).then(() => {
      const pick = host.isConnected && D.worth(questions, given, seed, (ref) => globalThis.LF_VERSES?.[ref] ?? "");
      if (!pick) return;
      host.innerHTML = `<h2>A name worth remembering</h2><p class="worth">${escape(pick.answer.name)}</p><p class="quiet">${escape(pick.question.prompt)}</p>${S.verse(pick.answer)}`;
      void S.fillVerses(host, [pick.answer]);
    });
  }

  screens.results = (data, { still = false, back = false } = {}) => {
    const round = data?.mode === "past" ? openRound(data) : data?.day ? openRound({ mode: "today", day: data.day }) : todayRound();
    if (round.results.length < 7) return S.go("home", null, { replace: true });
    const { questions, results, day, left } = round;
    const today = round.mode === "today";
    const sum = G.summary(results), full = D.baskets(left);
    const streak = today ? D.streakNow(store.get("streak"), dayNow()) : 0;
    const fedLine = sum.fed ? `You would have fed ${G.people(sum.fed)} with the ${G.haul(sum)} you got.` : today ? "Nobody was fed today, but tomorrow brings new bread." : "Nobody was fed this time, but there is always more bread.";
    show(`
      ${today ? "" : `<p class="quiet">${escape(longDate(day))}</p>`}
      ${lunch(results)}
      <h1 class="ask">${fedLine}</h1>
      ${sum.fed >= G.CROWD ? "<p class=\"lead\">That's every person on the hill.</p>" : ""}
      ${left?.names.length ? `<div>${basketRow(full)}<p>${full === 12 ? "All twelve baskets of leftovers, full." : `And ${full} ${full === 1 ? "basket" : "baskets"} of leftovers.`} <span class="quiet">${left.names.map(escape).join(", ")}</span>${left.done || full === 12 ? "" : ' <button class="plain" id="leftovers">Gather some more</button>'}</p></div>` : left?.done ? "" : '<p>Twelve baskets are still waiting to be filled. <button class="plain" id="leftovers">Gather the leftovers</button></p>'}
      ${streak > 1 ? `<p>That's ${streak} days in a row.</p>` : ""}
      ${S.notSaved()}
      <div class="steps pair"><button id="share">Share my result</button><button class="second" id="picture">Make a picture</button></div>
      <p class="note" id="note" role="status"></p>
      ${today ? `<section class="give">
        <h2>Want to feed someone for real?</h2>
        <p>If you would like to help, you can donate to ${escape(charity.name)}, ${escape(charity.about)}.</p>
        <a class="button" href="${escape(charity.url)}" target="_blank" rel="noopener noreferrer">Donate to ${escape(charity.name)}</a>
        <small>Opens their own website in a new tab. This game isn't connected with them and never handles your money.</small>
      </section>` : ""}
      <section><h2>${today ? "Today's answers" : "Your answers"}</h2>
        <ul class="rows">${questions.map((q, i) => `<li><button data-i="${i}"><span>${results[i] ? escape(results[i].name) : "No answer"}<small>${escape(q.prompt)}</small></span><span>${results[i]?.people ?? 0} fed</span></button></li>`).join("")}</ul>
        <p class="quiet">Choose one to see everything that would have counted.</p></section>
      <section id="worth"></section>
      ${today ? `<p id="until" data-day="${day}">${day === dayNow() ? untilLine() : newSeven}</p>` : ""}
      <div class="steps loose"><button class="second" id="on">${today ? "Practice a theme" : "Play another day"}</button><button class="plain" id="start">Back to the start</button></div>`, { title: "Your result", still });
    hillside.feed(sum.fed, true);
    hillside.baskets(full);
    if (data?.fresh && !still && !back) { sound("finish"); if (full === 12) hillside.celebrate(); }
    worthRemembering(panel.querySelector("#worth"), questions, [...results.map((r) => r?.name), ...(left?.names ?? [])], day);
    const on = (id, run) => panel.querySelector(id)?.addEventListener("click", run);
    on("#leftovers", () => offerLeftovers(round));
    on("#share", () => void share(D.shareText(day, results, full, link())));
    on("#picture", () => S.picture({ day, date: longDate(day), fed: sum.fed, haul: G.haul(sum), baskets: full, text: D.shareText(day, results, full, link()) }));
    on("#on", () => S.go(today ? "practice" : "past"));
    on("#start", S.goHome);
    panel.querySelector(".rows").addEventListener("click", (e) => {
      const row = e.target.closest("button");
      if (row) allAnswers(questions[row.dataset.i], Number(row.dataset.i), [results[row.dataset.i]?.name, ...(left?.id === questions[row.dataset.i].id ? left.names : [])].filter(Boolean));
    });
  };
  screens.results.keep = true;

  const newSeven = '<button data-go="play">Today\'s new seven are ready</button>';
  const untilLine = () => `Seven new questions in ${D.untilNext(new Date())}.`;
  const link = () => (location.protocol === "https:" ? location.origin + location.pathname : "");
  async function share(text) {
    const note = panel.querySelector("#note");
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { return void await navigator.share({ text }); } catch (error) { if (error?.name === "AbortError") return; }
    }
    const worked = await S.copy(text);
    note.classList.toggle("good", worked);
    note.textContent = worked ? "Copied. Paste it anywhere." : "Your browser blocked copying. Make a picture instead.";
  }

  /* ---- Practice: one theme, for as long as you like ---- */
  let session = null;
  const themeName = (key) => globalThis.LF_THEMES.find((t) => t.key === key)?.name ?? "Every theme";
  function practice() {
    if (!session.deck.length) session.deck = D.deck(session.theme, Date.now() % 1e9, session.asked.at(-1)?.id);
    const q = session.deck.shift();
    if (session.hill >= G.CROWD) session.hill = 0;
    hillside.baskets(0);
    hillside.feed(session.hill, true);
    question({
      q, strip: "", place: `${themeName(session.theme)}, question ${session.asked.length + 1}`, seconds: session.seconds,
      onDone({ answer, typed, why, typedOn, misses }) {
        const people = answer ? G.peopleFed(0, answer.tier) : 0;
        session.asked.push(q);
        if (answer) { session.given.push(answer.name); remember(q, answer.name, true); }
        session.fed += people;
        session.hill = Math.min(G.CROWD, session.hill + people);
        reveal({ q, slot: 0, answer, typed, why, typedOn, misses, people, strip: "", next: "Next question", onNext: practice, onStop: () => S.go("practiced", null, { replace: true }) });
        hillside.feed(session.hill);
        if (session.hill >= G.CROWD) { hillside.celebrate(); say(`${answer.name}. The whole hillside is fed. Another crowd is on its way.`); }
      },
    });
  }
  screens.practicing = (data, { back = false } = {}) => {
    if (!back || !session) session = { theme: data?.theme ?? "", seconds: data?.seconds ?? 0, deck: [], asked: [], given: [], fed: 0, hill: 0 };
    practice();
  };
  screens.practiced = () => {
    if (!session?.asked.length) return S.go("practice", null, { replace: true });
    const { asked, given, fed, theme } = session;
    show(`
      <h1>${fed ? `You fed ${G.people(fed)} in practice.` : "Good practice."}</h1>
      <p>${asked.length === 1 ? "One question" : `${count(asked.length)} questions`} from ${escape(theme ? themeName(theme) : "every theme")}, and ${given.length === asked.length ? "you had an answer for every one" : `you had an answer for ${given.length}`}.</p>
      <div class="steps"><button id="more">Practice something else</button><button class="plain" id="start">Back to the start</button></div>
      <section id="worth"></section>`, { title: "Practice" });
    worthRemembering(panel.querySelector("#worth"), asked, given, asked.length);
    panel.querySelector("#more").addEventListener("click", () => S.go("practice", null, { replace: true }));
    panel.querySelector("#start").addEventListener("click", S.goHome);
  };

  Object.assign(S, { newSeven, todayRound, carryOver, dayNow, longDate, untilLine, count });
})();

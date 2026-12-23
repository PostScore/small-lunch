// The quieter screens: past days, practice themes, Your table, how to play and settings.
(() => {
  const G = globalThis.LF, D = globalThis.LF_DAILY, S = globalThis.LF_SHELL;
  const { escape, panel, store, settings, screens, show, count } = S;
  const PAGE = 14;
  const on = (id, run) => panel.querySelector(id)?.addEventListener("click", run);
  const home = '<div class="steps loose"><button class="second" id="start">Back to the start</button></div>';

  /* ---- Past days ---- */
  screens.past = (data, { still = false } = {}) => {
    const today = S.dayNow();
    const days = store.get("days") ?? {}, past = store.get("past") ?? {}, begun = store.get("pastday");
    // Short enough to stay on one line beside the score on a phone.
    const dateOf = (day) => D.dateOf(day, new Date()).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric" });
    const row = (day) => {
      const fed = Math.max(days[day]?.fed ?? -1, past[day] ?? -1);
      const half = begun?.day === day && begun.results?.length > 0 && begun.results.length < 7;
      return `<li><button data-day="${day}" class="${half ? "half" : fed >= 0 ? "done" : ""}"><span>${escape(dateOf(day))}</span><span>${half ? "Keep going" : fed >= 0 ? `${count(fed)} fed` : "Play"}</span></button></li>`;
    };
    let shown = Math.min(today - 1, data?.shown ?? PAGE);
    const rows = () => Array.from({ length: shown }, (_, i) => row(today - 1 - i)).join("");
    show(today < 2 ? `
      <h1>Past days</h1>
      <p>Today is the very first seven. From tomorrow, every earlier day waits here for you to play or replay, free.</p>${home}` : `
      <h1>Past days</h1>
      <p>Play any earlier day, as often as you like. It doesn't change today's result or your days in a row.</p>
      <ul class="rows" id="days">${rows()}</ul>
      ${shown < today - 1 ? '<button class="second" id="older">Show earlier days</button>' : ""}${home}`, { title: "Past days", still });
    on("#start", S.goHome);
    on("#days", (e) => {
      const day = Number(e.target.closest("button")?.dataset.day);
      if (!day) return;
      // A finished replay starts afresh; one left halfway carries on.
      if (store.get("pastday")?.results?.length >= 7) store.set("pastday", null);
      S.go("play", { mode: "past", day });
    });
    on("#older", (e) => {
      const first = shown;
      shown = Math.min(today - 1, shown + PAGE);
      panel.querySelector("#days").innerHTML = rows();
      panel.querySelectorAll("#days button")[first]?.focus();
      if (shown === today - 1) e.target.remove();
    });
  };
  screens.past.keep = true;

  /* ---- Practice ---- */
  screens.practice = (_data, { still = false } = {}) => {
    const seconds = settings().seconds || G.SECONDS;
    const themes = globalThis.LF_THEMES.map((t) => ({ ...t, size: D.inTheme(t.key).length })).filter((t) => t.size);
    show(`
      <h1>Practice a theme</h1>
      <p>Endless questions, with no clock. Nothing here changes today's result.</p>
      <div class="steps"><button id="mix" data-theme="">Mix every theme</button></div>
      <label class="check"><input type="checkbox" id="clock"> Use the ${seconds}-second clock</label>
      <ul class="rows" id="themes">${themes.map((t) => `<li><button data-theme="${t.key}"><span>${escape(t.name)}</span><span>${t.size}<span class="unseen"> questions</span></span></button></li>`).join("")}</ul>${home}`, { title: "Practice a theme", still });
    const start = (e) => {
      const button = e.target.closest("button");
      if (button) S.go("practicing", { theme: button.dataset.theme, seconds: panel.querySelector("#clock").checked ? seconds : 0 });
    };
    on("#mix", start);
    on("#themes", start);
    on("#start", S.goHome);
  };
  screens.practice.keep = true;

  /* ---- Your table ---- */
  // Names found are written in; the rest stay as blank lines.
  const guests = (found, size) => `<ul class="guests">${found.map((name) => `<li>${escape(name)}</li>`).join("")}${'<li class="blank" aria-hidden="true"></li>'.repeat(size - found.length)}</ul>`;

  screens.table = (data, { still = false } = {}) => {
    const today = S.dayNow(), streak = store.get("streak");
    const { played, fed, baskets, best } = D.table(store.get("days"), streak);
    const run = D.streakNow(streak, today);
    const sets = D.collections(store.get("met"));
    const thoughts = store.get("thoughts") ?? [];
    const open = data?.open ?? sets.find((s) => s.found.length)?.id ?? sets[0].id;
    show(`
      <h1>Your table</h1>
      ${played ? `<p class="lead"><strong class="big">${count(fed)}</strong> people fed over ${played === 1 ? "one day" : `${count(played)} days`}${baskets ? `, with ${count(baskets)} ${baskets === 1 ? "basket" : "baskets"} left over` : ""}.</p>
      <dl class="facts">
        ${best ? `<div><dt>Best day</dt><dd>${count(best.fed)} fed on ${escape(S.longDate(best.day))}</dd></div>` : ""}
        ${run ? `<div><dt>Days in a row</dt><dd>${run}</dd></div>` : ""}
      </dl>
      <p class="quiet">One day off a week is a day of rest. It never breaks your days in a row.</p>` : `<p>This is where the people you feed and the names you find are kept. Play today's seven to set the first place.</p>
      <div class="steps"><button id="play">Start today's seven</button></div>`}
      ${S.notSaved()}
      <section><h2>Names you've found</h2>
        <p class="quiet">Every answer you give, on any day or in practice, is written in here.</p>
        ${sets.map((s) => `<details class="set" id="set-${s.id}" ${s.id === open ? "open" : ""}><summary><span>${escape(s.name)}</span><span>${s.found.length} of ${s.size}</span></summary>
          ${guests(s.found, s.size)}
          ${s.found.length < s.size ? `<button class="plain" data-fill="${s.id}">Fill in ${s.found.length ? "the rest" : "this list"}<span class="unseen">: ${escape(s.name)}</span></button>` : '<p class="quiet">Every place is taken.</p>'}</details>`).join("")}
      </section>
      ${thoughts.length ? `<section><h2>Answers you think are right</h2>
        <p class="quiet">Kept on this device only. Copy the list and send it to whoever shared the game with you.</p>
        <ul class="more">${thoughts.map((t) => `<li><span>${escape(t.typed)}<small>${escape(t.prompt)}</small></span></li>`).join("")}</ul>
        <div class="steps pair"><button class="second" id="copy">Copy the list</button><button class="plain" id="clear">Clear it</button></div>
        <p class="note" id="note" role="status"></p></section>` : ""}
      ${home}`, { title: "Your table", still, focus: data?.open ? `#set-${data.open} summary` : "h1" });
    if (data?.open) panel.querySelector(`#set-${data.open}`)?.scrollIntoView({ block: "nearest" });
    on("#start", S.goHome);
    on("#play", () => S.go("play"));
    on("#copy", async () => {
      const worked = await S.copy(D.thoughtText(thoughts));
      const note = panel.querySelector("#note");
      note.classList.toggle("good", worked);
      note.textContent = worked ? "Copied. Paste it into a message." : "Your browser blocked copying. Select the list above instead.";
    });
    on("#clear", () => {
      store.set("thoughts", []);
      panel.querySelector("#clear").closest("section").remove();
      S.say("The list is cleared.");
      panel.querySelector("h1").focus();
    });
    panel.querySelectorAll("[data-fill]").forEach((b) => b.addEventListener("click", () => S.go("fill", { id: b.dataset.fill })));
  };
  screens.table.keep = true;

  /** Filling in one of those lists, with no clock. */
  screens.fill = (data) => {
    const set = D.collections(store.get("met")).find((s) => s.id === data?.id);
    if (!set || set.found.length >= set.size) return S.go("table", { open: data?.id }, { replace: true });
    S.gather({
      q: set.question, said: [], names: set.found, places: set.size, seconds: 0,
      place: (n) => `${n} of ${set.size} found`, strip: () => "", below: (names) => guests(names, set.size),
      onName: (_name, names) => S.sound(names.length === set.size ? "finish" : "basket"),
      onEnd: () => S.go("table", { open: set.id }, { replace: true }),
    });
  };

  /* ---- How to play ---- */
  screens.how = (_data, { still = false } = {}) => {
    show(`
      <h1>How to play</h1>
      <p>In John 6, one boy's five loaves and two fish fed a crowd of 5,000. Each day you get seven questions: five loaves, then two fish.</p>
      <p>Every question has many right answers. <strong>The rarer yours is, the more people it feeds.</strong> Seven of the rarest feed all 5,000.</p>
      <table class="amounts"><caption>People fed by one answer</caption>
        <thead><tr><th scope="col">Your answer</th><th scope="col">Loaf</th><th scope="col">Fish</th></tr></thead>
        <tbody>${[5, 4, 3, 2, 1].map((tier) => `<tr><th scope="row">${G.RARITY[tier]}</th><td>${G.peopleFed(0, tier)}</td><td>${G.peopleFed(5, tier)}</td></tr>`).join("")}</tbody></table>
      <h2>Spelling doesn't matter</h2>
      <p>Type a name roughly and pick it from the row above the box. The suggestions are spelling help, not hints: some of them won't fit the question. Other names count too, so Dorcas works for Tabitha.</p>
      <h2>The clock</h2>
      <p>You get a moment to read each question before the clock starts. Settings has a longer clock, or none at all.</p>
      <h2>The leftovers</h2>
      <p>After the seventh question you can go back to one of them and fill up to twelve baskets. It's a bonus, and never changes the number you fed.</p>
      <h2>If we got it wrong</h2>
      <p>We decided how rare each answer is by hand, and we will have missed some good ones. When we turn down something you believe is right, choose “I think that's right” and it's kept on your table to pass on.</p>
      <p class="quiet">Verses are from the King James Version. Everything you do stays on this device.</p>
      <div class="steps loose"><button id="start">Back to the start</button></div>`, { title: "How to play", still });
    on("#start", S.goHome);
  };
  screens.how.keep = true;

  /* ---- Settings ---- */
  screens.settings = (_data, { still = false } = {}) => {
    const now = settings();
    const time = (value, label) => `<label class="check"><input type="radio" name="seconds" value="${value}" ${now.seconds === value ? "checked" : ""}> ${label}</label>`;
    const box = (key, label, more) => `<label class="check"><input type="checkbox" name="${key}" ${now[key] ? "checked" : ""}> <span>${label}<small>${more}</small></span></label>`;
    show(`
      <h1>Settings</h1>
      <form id="settings">
        <fieldset><legend>Time for each question</legend>
          ${time(25, "25 seconds")}${time(45, "45 seconds")}${time(0, "No clock")}</fieldset>
        <fieldset><legend>Help and comfort</legend>
          ${box("help", "Typing suggestions", "Names to pick from as you type")}
          ${box("sound", "Sound", "Soft notes for answers and the last few seconds")}
          ${box("large", "Larger text", "Everywhere in the game")}</fieldset>
      </form>
      ${S.notSaved() || '<p class="quiet">Changes are saved on this device as you make them.</p>'}
      <div class="steps loose"><button id="start">Done</button></div>`, { title: "Settings", still });
    panel.querySelector("#settings").addEventListener("submit", (e) => e.preventDefault());
    panel.querySelector("#settings").addEventListener("change", ({ target }) => {
      globalThis.LF_PAGE.change({ [target.name]: target.type === "radio" ? Number(target.value) : target.checked });
      S.applySettings();
      if (target.name === "sound") S.sound("right");
    });
    on("#start", S.goHome);
  };
  screens.settings.keep = true;
})();

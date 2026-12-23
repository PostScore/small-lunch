// The frame around every screen of the daily game: the hillside, the panel, moving between screens,
// the sheet that slides over them, sound, and fitting above a phone's keyboard.
(() => {
  const G = globalThis.LF;
  const { escape, store, settings } = globalThis.LF_PAGE;
  const root = document.documentElement;
  const [panel, scene, counter, live, homeButton, sheet] = ["panel", "scene", "fed", "say", "home", "sheet"].map((id) => document.getElementById(id));
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // The same test as in style.css: the hillside stands beside the panel instead of above it.
  const beside = matchMedia("(min-width: 900px), (min-width: 640px) and (max-height: 500px)");
  const crowd = globalThis.LF_createCrowd(document.getElementById("crowd"));

  /* ---- The hillside ---- */
  const showCount = (n) => { counter.textContent = n.toLocaleString("en-US"); };
  const hillside = {
    feed: (n, instant) => crowd.feed(Math.min(n, G.CROWD), showCount, instant || calm.matches),
    baskets: (n) => crowd.baskets?.(n),
    celebrate: () => { if (!calm.matches) crowd.celebrate?.(); },
  };

  /* ---- Sound and settings ---- */
  const sound = (name) => { if (settings().sound) globalThis.LF_SOUNDS?.play?.(name); };
  function applySettings() {
    root.classList.toggle("large", settings().large);
    globalThis.LF_SOUNDS?.on?.(settings().sound);
    fit();
  }
  const saves = () => { try { localStorage.setItem("loaves.check", "1"); localStorage.removeItem("loaves.check"); return store.works(); } catch { return false; } };
  const notSaved = () => (saves() ? "" : `<p class="quiet">Your browser isn't letting this page save, so your progress lasts until you close it.</p>`);

  /* ---- Fitting above the keyboard ---- */
  // Phones do not shrink the page when the keyboard opens, only the part you can see.
  const view = globalThis.visualViewport;
  function fit() {
    const tall = view ? view.height * view.scale : innerHeight;
    root.classList.toggle("tight", tall < 620);
    scene.style.height = "";
    const last = panel.querySelector(".again"), entry = tall < 620 && !beside.matches && panel.querySelector(".entry");
    last?.classList.remove("unseen");
    if (!entry) return;
    const over = () => entry.getBoundingClientRect().bottom + scrollY + 8 - tall;
    if (over() > 0) scene.style.height = `${Math.max(56, scene.offsetHeight - over())}px`;
    // With large text on a small phone, "last time you said" gives way to the box itself.
    if (over() > 8) last?.classList.add("unseen");
    if (panel.contains(document.activeElement)) window.scrollTo(0, 0);
  }
  view?.addEventListener("resize", fit);
  addEventListener("resize", fit);

  /* ---- Screens ---- */
  const screens = {};
  let leave = null;

  /** Tells a screen reader something, even when the words are the same as last time. */
  const say = (text) => { live.textContent = live.textContent === text ? `${text}\u00a0` : text; };

  /**
   * Puts a screen in the panel. `focus` is what the keyboard lands on; without it the heading is focused,
   * so a screen reader reads the new screen from its top. `still` leaves focus alone, for the first screen of a visit.
   */
  function show(html, { title = "", focus = "h1", still = false, onLeave = null, home = true } = {}) {
    leave?.();
    leave = onLeave;
    if (sheet.open) sheet.close();
    panel.innerHTML = html;
    homeButton.hidden = !home;
    document.title = title ? `${title} | Small Lunch` : "Small Lunch: the Bible game that feeds 5,000";
    panel.querySelector("h1")?.setAttribute("tabindex", "-1");
    window.scrollTo(0, 0);
    fit();
    if (!still) panel.querySelector(focus)?.focus({ preventScroll: true });
  }

  // The browser's Back button moves between screens. `depth` is how many screens lie between here and the first.
  const depth = () => history.state?.depth ?? 0;
  function note(name, data, replace) {
    const state = { name, data, depth: replace ? depth() : depth() + 1 };
    try { history[replace ? "replaceState" : "pushState"](state, "", name === "home" ? "#" : `#${name}`); } catch { /* Back then leaves the game */ }
  }
  /** Opens a screen by name. */
  function go(name, data = null, { replace = false } = {}) {
    note(name, data, replace);
    screens[name](data, {});
  }
  function goHome() {
    if (depth() > 0) history.go(-depth());
    else go("home", null, { replace: true });
  }
  addEventListener("popstate", (e) => {
    const name = e.state?.name ?? "home";
    screens[screens[name] ? name : "home"](e.state?.data ?? null, { back: true });
  });
  homeButton.addEventListener("click", goHome);

  /** The first screen of a visit. A reload stays on the quiet screens, but never drops anyone into a running clock. */
  function begin() {
    const { name, data } = history.state ?? { name: location.hash.slice(1), data: null };
    const stay = screens[name]?.keep ? name : "home";
    if (stay !== name || !history.state) note(stay, stay === name ? data : null, true);
    applySettings();
    screens[stay](stay === name ? data : null, { still: true });
  }

  /* ---- The sheet: a panel over the screen, for things to look at and close ---- */
  function openSheet(title, html, opened) {
    sheet.innerHTML = `<div class="sheet-top"><h2 id="sheet-title" tabindex="-1">${escape(title)}</h2><button class="second" data-close>Close</button></div><div class="sheet-body">${html}</div>`;
    sheet.querySelector("[data-close]").addEventListener("click", () => sheet.close());
    sheet.showModal();
    sheet.scrollTop = 0;
    sheet.querySelector("h2").focus({ preventScroll: true });
    opened?.(sheet);
  }
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  /** Copies text, also in browsers without the newer way. True when it worked. */
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* the older way */ }
    const field = document.createElement("textarea");
    field.value = text;
    field.className = "unseen";
    const back = document.activeElement;
    (sheet.open ? sheet : document.body).append(field);
    field.select();
    let worked = false;
    try { worked = document.execCommand("copy"); } catch { /* blocked */ }
    field.remove();
    back?.focus?.({ preventScroll: true });
    return worked;
  }

  /** The words of a verse, with the answer marked, filled in as soon as they have loaded. */
  function verse(answer) {
    const words = globalThis.LF_VERSES?.[answer.ref];
    return `<figure class="verse" data-ref="${escape(answer.ref)}" data-name="${escape(answer.name)}">${words === undefined ? '<blockquote class="waiting"></blockquote>' : versed(words, answer)}<figcaption>${escape(answer.ref)}, King James Version</figcaption></figure>`;
  }
  function versed(text, answer) {
    const at = globalThis.LF_DAILY.find(text, answer);
    const words = `<blockquote>${at ? `${escape(text.slice(0, at[0]))}<mark>${escape(text.slice(...at))}</mark>${escape(text.slice(at[1]))}` : escape(text)}</blockquote>`;
    // Newer Bibles use the answer's own word in this verse, where the King James says the same thing differently.
    return globalThis.LF_REWORDED?.has(`${answer.ref}|${answer.name}`) ? `${words}<p class="reworded">The King James puts “${escape(answer.name)}” in its own words here.</p>` : words;
  }
  /** Fills in any verse that had not loaded yet. When it cannot be loaded, the reference is still there to look up. */
  async function fillVerses(host, answers) {
    for (const figure of host.querySelectorAll(".verse")) {
      const blank = figure.querySelector(".waiting");
      const answer = blank && answers.find((a) => a.ref === figure.dataset.ref && a.name === figure.dataset.name);
      if (!answer) continue;
      const text = await globalThis.LF_PAGE.verse(answer.ref);
      if (text) blank.outerHTML = versed(text, answer); else { blank.remove(); figure.querySelector("figcaption").textContent = `You can read it in ${answer.ref}.`; }
    }
  }

  /* ---- Pieces more than one screen uses ---- */
  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  /** The five loaves and two fish, filled as they are won. */
  const lunch = (results, current = -1, fresh = -1) => `<ol class="lunch" aria-hidden="true">${Array.from({ length: 7 }, (_, slot) => {
    const kind = G.kindOf(slot);
    const state = slot === current ? "now" : slot >= results.length ? "" : results[slot] ? "got" : "missed";
    return `<li class="${state} is-${kind}${slot === fresh ? " fresh" : ""}">${icon(kind)}</li>`;
  }).join("")}</ol>`;
  const basketRow = (full, places = 12) => `<ol class="baskets" aria-hidden="true">${Array.from({ length: places }, (_, i) => `<li class="${i < full ? "full" : ""}">${icon("basket")}</li>`).join("")}</ol>`;

  globalThis.LF_SHELL = { panel, sheet, screens, hillside, sound, fit, applySettings, saves, notSaved, say, show, go, goHome, begin, openSheet, copy, verse, fillVerses, icon, lunch, basketRow, escape, store, settings };
})();

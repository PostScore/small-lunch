// The answer box: a text field with a small row of spelling suggestions just above it, where a phone keyboard cannot cover them.
// Used by the daily game, the church leader's page and phones.
(() => {
  const G = globalThis.LF;
  const { escape } = globalThis.LF_PAGE;
  let made = 0;

  /**
   * options: question, onAnswer(answer, typed), and optionally
   *   label, button, help (show suggestions, default true), placeholder,
   *   onMiss(typed, verdict): told when something is not accepted,
   *   exact: read() gives only what is right as typed, never a "Did you mean" nobody has agreed to (church mode).
   */
  function answerBox(host, options) {
    const id = `box${++made}`;
    let { question } = options;
    let offers = [], chosen = -1, asking = null;

    host.innerHTML = `
      <form class="answer-box" autocomplete="off">
        <label for="${id}">${escape(options.label ?? "Your answer")}</label>
        <ul class="offers" id="${id}-list" role="listbox" aria-label="Spelling suggestions"></ul>
        <div class="entry">
          <input type="text" id="${id}" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${id}-list" aria-describedby="${id}-note"
            autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="60" placeholder="${escape(options.placeholder ?? "")}">
          <button>${escape(options.button ?? "Feed")}</button>
        </div>
        <p class="note" id="${id}-note" role="status"></p>
      </form>`;
    const form = host.querySelector("form");
    const input = host.querySelector("input");
    const list = host.querySelector(".offers");
    const note = host.querySelector(".note");

    function paint() {
      list.innerHTML = offers.map((o, i) => `<li role="option" id="${id}-${i}" aria-selected="${i === chosen}" data-i="${i}"><span>${escape(o.name)}</span>${o.also ? ` <small>also called ${escape(o.also)}</small>` : ""}</li>`).join("");
      input.setAttribute("aria-expanded", String(offers.length > 0));
      if (chosen >= 0) input.setAttribute("aria-activedescendant", `${id}-${chosen}`); else input.removeAttribute("aria-activedescendant");
    }
    function look() {
      offers = options.help === false ? [] : G.suggest(question, input.value);
      // Nothing to offer once the only suggestion is already typed.
      if (offers.length === 1 && G.tidy(offers[0].name) === G.tidy(input.value)) offers = [];
      chosen = -1;
      paint();
    }
    function say(text, good) {
      note.textContent = text;
      note.classList.toggle("good", Boolean(good));
    }
    function accept(answer, typed) {
      clear();
      options.onAnswer(answer, typed);
    }
    function clear() {
      input.value = "";
      offers = [];
      chosen = -1;
      asking = null;
      say("");
      paint();
    }
    function submit() {
      const typed = input.value.trim();
      if (!typed) return;
      if (asking) return accept(asking, typed);
      const result = G.judge(question, typed);
      if (result.verdict === "yes") return accept(result.answer, typed);
      if (result.verdict === "maybe") {
        asking = result.answer;
        offers = [{ name: result.answer.name, also: "" }];
        chosen = 0;
        paint();
        return say(`Did you mean ${result.answer.name}? Press Enter again, or tap it.`, true);
      }
      if (result.verdict === "known") say(`“${result.name}” is in the Bible, but doesn't fit this one. Try another.`);
      else if (result.close.length && G.tidy(result.close[0]) !== G.tidy(typed)) say(`We don't know “${typed}”. Did you mean ${result.close[0]}?`);
      else say(`We don't have “${typed}” for this one. Try another.`);
      input.select();
      options.onMiss?.(typed, result);
    }
    function take(i) {
      const offer = offers[i];
      if (!offer) return;
      if (asking) return submit();
      input.value = offer.name;
      submit();
      input.focus();
    }

    input.addEventListener("input", () => { asking = null; say(""); look(); });
    input.addEventListener("keydown", (e) => {
      if (e.isComposing) return;
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && offers.length) {
        e.preventDefault();
        const step = e.key === "ArrowDown" ? 1 : -1;
        chosen = chosen < 0 ? (step > 0 ? 0 : offers.length - 1) : (chosen + step + offers.length) % offers.length;
        paint();
      } else if (e.key === "Escape" && offers.length) {
        e.stopPropagation();
        offers = [];
        chosen = -1;
        asking = null;
        paint();
      }
    });
    form.addEventListener("submit", (e) => { e.preventDefault(); if (chosen >= 0 && !asking) take(chosen); else submit(); });
    // Keep the phone keyboard open when a suggestion is tapped.
    list.addEventListener("pointerdown", (e) => e.preventDefault());
    list.addEventListener("click", (e) => { const item = e.target.closest("li"); if (item) take(Number(item.dataset.i)); });

    return {
      input, say, clear,
      focus: () => input.focus({ preventScroll: true }),
      /** Whatever is typed right now, if it is right, or nearly right unless `exact` was asked for. For when the clock runs out. */
      read() {
        const result = input.value.trim() ? G.judge(question, input.value) : null;
        return result?.verdict === "yes" || (result?.verdict === "maybe" && !options.exact) ? result.answer : null;
      },
      ask(next) { question = next; clear(); },
      lock(on) { input.disabled = on; form.querySelector("button").disabled = on; if (on) { offers = []; paint(); } },
    };
  }

  globalThis.LF_answerBox = answerBox;
})();

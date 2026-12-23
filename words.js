// Spelling help: suggestions while typing, and a fair reply when an answer is not accepted.
// Suggestions come from every answer in the game, right or wrong for this question, so they
// help with spelling without giving the answer away.
(() => {
  const G = globalThis.LF;

  /** Roughly how a word sounds, so "Nebucanezer" sits next to "Nebuchadnezzar". @param {string} text */
  const sound = (text) => G.tidy(text)
    .replace(/p?ph/g, "f").replace(/ck|ch|qu|q/g, "k").replace(/c(?=[eiy]|ae)/g, "s").replace(/c/g, "k")
    .replace(/x/g, "ks").replace(/z/g, "s").replace(/w/g, "v").replace(/([bdgkprst])h/g, "$1").replace(/^kn/, "n")
    .replace(/[aeiouy]+h?/g, "a").replace(/([a-z])\1+/g, "$1").replace(/ /g, "");

  /** Fewest slips between what was typed and the start of a longer word. @param {string} typed @param {string} word */
  function slipsAtStart(typed, word) {
    let earlier = /** @type {number[]} */ ([]);
    let before = Array.from({ length: word.length + 1 }, (_, j) => j);
    for (let i = 1; i <= typed.length; i++) {
      const row = [i];
      for (let j = 1; j <= word.length; j++) {
        row[j] = Math.min(before[j] + 1, row[j - 1] + 1, before[j - 1] + (typed[i - 1] === word[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && typed[i - 1] === word[j - 2] && typed[i - 2] === word[j - 1]) row[j] = Math.min(row[j], earlier[j - 2] + 1);
      }
      [earlier, before] = [before, row];
    }
    return Math.min(...before);
  }

  /** @type {Map<string, LFTerm>} */
  const terms = new Map();
  for (const q of G.questions) {
    for (const a of q.answers) {
      const id = a.spellings[0];
      /** @type {LFTerm} */
      const term = terms.get(id) ?? { name: a.name, kinds: new Set(), words: [], times: 0 };
      // "Something or someone" questions do not say which one an answer is, so they keep a label of their own.
      term.kinds.add(q.kind);
      term.times++;
      for (const text of a.spellings) {
        let word = term.words.find((w) => w.text === text);
        if (!word) term.words.push(word = { text, sound: sound(text), name: false });
        word.name ||= /^(?:who|where|book)$/.test(q.kind);
      }
      terms.set(id, term);
    }
  }
  const all = [...terms.values()];
  // A main name wins over the same word used as another name for someone else.
  /** @type {Map<string, string>} */
  const known = new Map();
  for (const t of all) for (const w of t.words) known.set(w.text, t.name);
  for (const t of all) known.set(G.tidy(t.name), t.name);

  /** Lower is closer; null means not close. @param {string} typed @param {string} heard @param {{text: string, sound: string}} word */
  function distance(typed, heard, word) {
    if (word.text === typed) return -3;
    if (word.text.startsWith(typed)) return 0;
    if (word.text.includes(` ${typed}`)) return 1;
    if (heard[0] !== word.sound[0] || typed.length > word.text.length + 3) return null;
    const near = slipsAtStart(typed, word.text);
    const allowed = typed.length >= 9 ? 4 : typed.length >= 6 ? 2 : typed.length >= 4 ? 1 : 0;
    if (near <= allowed) return 1 + near;
    if (heard.length >= 3 && slipsAtStart(heard, word.sound) <= (heard.length >= 7 ? 1 : 0)) return 2 + near / 2;
    return null;
  }

  const capital = (/** @type {string} */ text) => text.replace(/(^| )[a-z]/g, (c) => c.toUpperCase());

  /** The other name to show. A listed misspelling is shown as the name it is a slip of. @param {LFTerm} term @param {number} i */
  function otherName(term, i) {
    const { text } = term.words[i];
    const real = term.words.slice(0, i).findIndex((w) => G.slips(w.text, text) <= 2);
    return real === 0 || term.words[0].text.startsWith(text) ? "" : capital(real > 0 ? term.words[real].text : text);
  }

  const proper = /^(?:who|where|book)$/;
  const plain = (/** @type {string} */ name) => G.tidy(name).replace(/s$/, "");

  /**
   * Up to `most` names that look or sound like what is being typed, best known first. How well known
   * comes from how often a name turns up in the whole game, so it is the same whatever the question.
   * `also` is the other name that matched, when it was not the main one: "dor" finds Tabitha, also called Dorcas.
   * @param {LFQuestion} question @param {string} typed @returns {{name: string, also: string}[]}
   */
  function suggest(question, typed, most = 3) {
    const text = G.tidy(typed);
    if (text.length < 3 || question.kind === "phrase") return [];
    const heard = sound(text);
    const kinds = [question.kind, ...question.kind.split(",")];
    /** @type {{name: string, also: string, score: number, tie: number}[]} */
    const found = [];
    for (const term of all) {
      if (term.name.length > 30 || !kinds.some((k) => term.kinds.has(k))) continue;
      let best = null;
      for (const [i, word] of term.words.entries()) {
        // "Storm" for Rain and "Peter's brother" for Andrew are accepted as answers, but are no help with spelling.
        if (i > 0 && (!word.name || (text.length < 8 && word.text.includes(" ")))) continue;
        const far = distance(text, heard, word);
        // Another name has to match well to be worth showing.
        if (far === null || (i > 0 && far > 2)) continue;
        const score = far + (i > 0 ? 0.6 : 0) + (/[,'’]/.test(term.name) && far >= 0 ? 1.5 : 0) - Math.min(1.6, 0.4 * Math.log2(term.times));
        if (!best || score < best.score) best = { name: term.name, also: i > 0 ? otherName(term, i) : "", score, tie: G.slips(text, word.text) - Math.max(0, word.text.length - text.length) };
      }
      if (best) found.push(best);
    }
    found.sort((a, b) => a.score - b.score || a.tie - b.tie || a.name.length - b.name.length || a.name.localeCompare(b.name));
    /** @type {{name: string, also: string}[]} */
    const offers = [];
    for (const { name, also, score } of found) {
      if (offers.length === most || score > found[0].score + 3) break;
      const same = offers.some((o) => plain(o.name) === plain(name)
        // "Nathanael, also called Bartholomew" adds nothing next to Bartholomew himself.
        || (also && plain(o.name) === plain(also))
        // "Donkey braying" adds nothing next to Donkey. "Mary Magdalene" does add something next to Mary.
        || (!proper.test(question.kind) && plain(name).startsWith(`${plain(o.name)} `)));
      if (!same) offers.push({ name, also });
    }
    return offers;
  }

  const small = new Set("a an the of in on at to for with from and or by was is it his her their its he she they them who when that be being up out into over".split(" "));
  const root = (/** @type {string} */ word) => word.replace(/(?:ing|ed|es|s|e)$/, "");
  const parts = (/** @type {string} */ text) => text.split(" ").filter((w) => !small.has(w)).map(root).filter(Boolean);

  /**
   * People word an event their own way: "when David killed Goliath", "crossing over the Jordan". If what they
   * typed holds one answer, or its main words all belong to one answer, that is probably it. Always asked, never assumed.
   * @param {LFQuestion} question @param {string} text already tidied
   */
  function inOtherWords(question, text) {
    const said = parts(text);
    if (said.length < 2 || question.kind === "who" || question.kind === "where" || question.kind === "book") return null;
    let most = 0;
    /** @type {Set<LFAnswer>} */
    let best = new Set();
    for (const answer of question.answers) {
      for (const spelling of answer.spellings) {
        const words = parts(spelling);
        const shared = words.filter((w) => said.includes(w)).length;
        // Two main words in common at least, and nothing left over on one side.
        if (shared < 2 || (shared !== words.length && shared !== new Set(said).size)) continue;
        if (shared > most) [most, best] = [shared, new Set()];
        if (shared === most) best.add(answer);
      }
    }
    return best.size === 1 ? [...best][0] : null;
  }

  /**
   * What to tell someone about what they typed.
   *   yes: right.  maybe: probably this right answer, ask first.
   *   known: a real Bible answer that does not fit this question.  no: not recognised.
   * @param {LFQuestion} question @param {string} typed @returns {LFVerdict}
   */
  function judge(question, typed) {
    const answer = G.match(question, typed);
    if (answer) return { verdict: "yes", answer };
    const text = G.tidy(typed);
    const elsewhere = known.get(text);
    // Say back the proper name when that is what they meant, and otherwise their own word.
    if (elsewhere) return { verdict: "known", name: G.slips(text, G.tidy(elsewhere)) <= 2 || G.tidy(elsewhere).split(" ").length === 1 ? elsewhere : capital(text) };
    if (text.length >= 4) {
      const heard = sound(text);
      const close = question.answers.map((a) => ({ a, far: Math.min(...a.spellings.map((s) => {
        const bySound = G.slips(heard, sound(s));
        const byLetter = G.slips(text, s);
        // It has to look alike as well as sound alike, or "piano" would be told about the flute.
        const near = s.length >= 4 && byLetter <= Math.floor(Math.max(text.length, s.length) * 0.4) && bySound <= (heard.length >= 7 ? 2 : heard.length >= 4 ? 1 : 0);
        return near ? bySound + byLetter / 10 : Infinity;
      })) })).filter((c) => c.far < Infinity).sort((a, b) => a.far - b.far);
      // Sounds exactly the same: accept it. Sounds nearly the same: ask.
      if (close.length && (close.length === 1 || close[0].far < close[1].far)) return { verdict: close[0].far < 1 && heard.length >= 4 ? "yes" : "maybe", answer: close[0].a };
    }
    const meant = inOtherWords(question, text);
    if (meant) return { verdict: "maybe", answer: meant };
    return { verdict: "no", close: suggest(question, typed, 1).map((c) => c.name) };
  }

  Object.assign(G, { sound, suggest, judge });
})();

// The rules of the game. No page or browser code in here, so it can be tested on its own.
(() => {
  const DAY_ONE = Date.UTC(2026, 11, 22);
  const SECONDS = 25;
  const CROWD = 5000;
  // Five loaves at 800 plus two fish at 500 feed exactly 5,000.
  const PEOPLE = {
    loaf: [0, 80, 240, 400, 600, 800],
    fish: [0, 50, 150, 250, 375, 500],
  };
  const RARITY = ["", "Very common", "Common", "Less common", "Rare", "Very rare"];
  const kindOf = (/** @type {number} */ slot) => (slot < 5 ? "loaf" : "fish");
  const peopleFed = (/** @type {number} */ slot, /** @type {number} */ tier) => PEOPLE[kindOf(slot)][tier];

  /** Lower case, no accents or punctuation, "First Peter" and "I Peter" both become "1 peter". @param {string} text */
  function tidy(text) {
    const t = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'\u2019\u2018]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim()
      .replace(/^(?:the|a|an|saint|st|mount|mt|king|queen)\s+(?=\S)/, "")
      .replace(/^(?:first|1st|i)\s+(?=\S)/, "1 ")
      .replace(/^(?:second|2nd|ii)\s+(?=\S)/, "2 ")
      .replace(/^(?:third|3rd|iii)\s+(?=\S)/, "3 ");
    return t;
  }

  /** How many single-letter slips (including two swapped letters) separate a from b. @param {string} a @param {string} b */
  function slips(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  // From names.js: other names that count in every question, unless another answer to it already uses the name.
  const OTHER_NAMES = Object.fromEntries(globalThis.LF_OTHER_NAMES.trim().split("\n").map((line) => line.split(": ")).map(([name, also]) => [tidy(name), also.split(", ").map(tidy)]));

  const questions = globalThis.LF_QUESTIONS.map((q) => {
    const answers = q.answers.trim().split("\n").map((line) => {
      const [name, tier, ref, also = ""] = line.split("|");
      const spellings = [name, ...also.split(",")].map(tidy).filter(Boolean);
      return { name, tier: Number(tier), ref, spellings };
    });
    const used = new Set(answers.flatMap((a) => a.spellings));
    for (const { spellings } of answers) {
      for (const other of OTHER_NAMES[spellings[0]] ?? []) if (!used.has(other)) { used.add(other); spellings.push(other); }
    }
    return { ...q, answers };
  });
  // What every known word means across the whole game. Real answers to other questions are never
  // treated as a misspelling: Judah is not Judas.
  //   main: it is an answer's own name somewhere.  owners: whose other name it is.
  //   kinds: the kinds of question it answers.  times: in how many questions.
  /** @type {Map<string, {main: boolean, kinds: Set<string>, times: number, owners: Set<string>}>} */
  const words = new Map();
  for (const q of questions) {
    for (const { spellings } of q.answers) {
      for (const [i, s] of spellings.entries()) {
        const word = words.get(s) ?? { main: false, kinds: new Set(), times: 0, owners: new Set() };
        word.main ||= i === 0;
        word.kinds.add(q.kind);
        word.times++;
        word.owners.add(spellings[0]);
        words.set(s, word);
      }
    }
  }

  /**
   * The words with a plain plural taken off the end, every way it could have been made:
   * "houses" could come from "hous" or "house". Judas is not two Judahs.
   * @param {string} text
   */
  const singles = (text) => {
    if (/\b(?:judas|annas|joses)$/.test(text) || !/[^s]s$/.test(text)) return [text];
    if (/ies$/.test(text)) return [text.replace(/ies$/, "y"), text.slice(0, -1)];
    return /(?:s|x|z|ch|sh)es$/.test(text) ? [text.slice(0, -1), text.slice(0, -2)] : [text.slice(0, -1)];
  };

  /** Finds the answer someone meant, or null. @param {LFQuestion} question @param {string} typed */
  function match(question, typed) {
    const text = tidy(typed);
    // "In the garden" means "garden", unless the longer words mean something of their own.
    const bare = tidy(text.replace(/^(?:in|on|at|by|near|from|with|to|into|under|inside|beside)\s+(?=\S)/, ""));
    return find(question, text) ?? (bare === text ? null : find(question, bare)) ?? find(question, afterOpening(question, text));
  }

  // "A time to sew" for "sew", when the question gives the opening words. These are how older and newer Bibles put them.
  const OPENINGS = [["you are", "ye are", "thou art"], ["whatever is", "whatsoever things are", "whatever things are"], ["love is not", "love does not", "love is", "love", "charity is not", "charity doth not", "charity is", "charity"]];
  /** @param {LFQuestion} question @param {string} text */
  function afterOpening(question, text) {
    const given = [...question.prompt.matchAll(/“([^”]+?)…”/g)].map((m) => tidy(m[1]));
    const all = given.flatMap((words) => [words, ...OPENINGS.filter((set) => set.includes(words)).flat()]);
    const opening = all.filter((words) => text.startsWith(`${words} `)).sort((a, b) => b.length - a.length)[0];
    return opening ? tidy(text.slice(opening.length + 1)) : "";
  }

  /** @param {LFQuestion} question @param {string} text already tidied */
  function find(question, text) {
    if (!text) return null;
    const exact = question.answers.find((a) => a.spellings.includes(text));
    if (exact) return exact;
    const word = words.get(text);
    // "Living stone" for "Living stones".
    const plain = singles(text).filter((s) => s.length >= 3);
    const same = question.answers.filter((a) => a.spellings.some((s) => singles(s).some((one) => plain.includes(one))));
    if (same.length === 1) return same[0];
    if (word) {
      // Another name for one person or thing is good in every question: Dorcas is always Tabitha.
      // It has to be nobody's own name, and mean only one of them. "His death" is a different one each time.
      if (word.main) return null;
      const [owner] = word.owners;
      // For a name, one question is enough. For anything else, two questions have to agree.
      const names = ["who", "where", "book"].filter((k) => word.kinds.has(k));
      const fits = names.length ? names.includes(question.kind) || !/^(?:who|where|book)$/.test(question.kind) : word.times > 1;
      const alone = word.owners.size === 1 && fits && !/^(?:his|her|their|its|two|three|other|another)\b/.test(owner);
      const theirs = alone && question.answers.find((a) => a.spellings[0] === owner);
      if (theirs) return theirs;
      // Otherwise it may still be a slip: "Absolom" is written down for two answers, but here it means Absalom.
    }
    const allowed = text.length >= 7 ? 2 : text.length >= 5 ? 1 : 0;
    const digits = text.replace(/\D/g, "");
    let best = allowed + 1;
    /** @type {LFAnswer[]} */
    let found = [];
    for (const answer of question.answers) {
      const near = Math.min(...answer.spellings.filter((s) => s.length >= 4 && s.replace(/\D/g, "") === digits).map((s) => slips(text, s)));
      if (near < best) [best, found] = [near, [answer]];
      else if (near === best && best <= allowed) found.push(answer);
    }
    return found.length === 1 ? found[0] : null;
  }

  /** Day number in the player's own calendar; 1 is the first day. @param {Date} date */
  const dayNumber = (date) => Math.max(1, Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - DAY_ONE) / 86_400_000) + 1);

  /** The same shuffle for everyone, from a number. @template T @param {T[]} list @param {number} seed */
  function shuffled(list, seed) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      seed = (Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) | 0;
      const j = (seed >>> 0) % (i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Which order of days is in use. Raise it when order.js changes days that people may have started, because an
  // unfinished day saved from an older order must not be carried into different questions.
  const MIX = 2;
  const byId = new Map(questions.map((q) => [q.id, q]));
  const order = globalThis.LF_ORDER.trim().split("\n").map((/** @type {string} */ line) => line.split(" ").map((id) => {
    const q = byId.get(id);
    if (!q) throw new Error(`order.js names a question that does not exist: ${id}`);
    return q;
  }));

  /**
   * The questions for a day, easiest first. The first time through they follow order.js. After that each half of
   * the days is mixed again on its own, so nothing returns within half a round, and every question keeps its place
   * in the day from easy to hard.
   * @param {number} day @returns {LFQuestion[]}
   */
  function questionsFor(day) {
    const round = Math.floor((day - 1) / order.length), at = (day - 1) % order.length;
    if (!round) return order[at];
    const half = Math.floor(order.length / 2), from = at < half ? 0 : half;
    const days = order.slice(from, at < half ? half : order.length);
    return order[at].map((_, slot) => shuffled(days, round * 100 + from + slot)[at - from][slot]);
  }

  /** @param {(LFResult | null)[]} results */
  function summary(results) {
    const got = results.map((r, slot) => (r ? kindOf(slot) : ""));
    return {
      fed: results.reduce((sum, r) => sum + (r?.people ?? 0), 0),
      loaves: got.filter((k) => k === "loaf").length,
      fish: got.filter((k) => k === "fish").length,
    };
  }

  /** "5 loaves and 1 fish" @param {{loaves: number, fish: number}} got */
  function haul({ loaves, fish }) {
    const parts = [];
    if (loaves) parts.push(`${loaves} ${loaves === 1 ? "loaf" : "loaves"}`);
    if (fish) parts.push(`${fish} fish`);
    return parts.join(" and ");
  }

  /** @param {number} n */
  const people = (n) => `${n.toLocaleString("en-US")} ${n === 1 ? "person" : "people"}`;

  /**
   * The streak after finishing a day. One missed day a week is a day of rest and does not break it.
   * `rested` is the last day that was missed that way.
   * @param {{day: number, count: number, rested?: number} | null} last @param {number} day
   */
  function nextStreak(last, day) {
    if (last?.day === day) return last;
    if (last?.day === day - 1) return { ...last, day, count: last.count + 1 };
    if (last?.day === day - 2 && day - 1 - (last.rested ?? -7) >= 7) return { day, count: last.count + 1, rested: day - 1 };
    return { day, count: 1 };
  }

  /** @param {number} day @param {(LFResult | null)[]} results @param {string} link */
  function shareText(day, results, link) {
    const squares = ["\u2B1C", "\u{1F7EB}", "\u{1F7E7}", "\u{1F7E8}", "\u{1F7E9}", "\u{1F7E6}"];
    const row = results.map((r) => squares[r?.tier ?? 0]);
    const { fed } = summary(results);
    return [`Small Lunch #${day}`, `I fed ${fed.toLocaleString("en-US")} of 5,000`,
      `\u{1F35E} ${row.slice(0, 5).join("")}  \u{1F41F} ${row.slice(5).join("")}`, link].filter(Boolean).join("\n");
  }

  globalThis.LF = { MIX, SECONDS, CROWD, RARITY, questions, kindOf, peopleFed, tidy, slips, match, dayNumber, questionsFor, shuffled, summary, haul, people, nextStreak, shareText };
})();

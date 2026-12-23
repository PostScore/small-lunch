// The daily game's own rules: saved days, leftovers, practice, collections and finding a name in a verse.
// No page code in here, so it can be tested on its own.
(() => {
  const G = globalThis.LF;
  const BASKETS = 12;

  // Lists with a fixed number of places. Your table shows the names found and leaves the rest blank.
  const SETS = [
    { id: "apostles", name: "The twelve apostles" },
    { id: "jacob-sons", name: "The twelve sons of Jacob" },
    { id: "minor-prophets", name: "The twelve minor prophets" },
    { id: "fruit", name: "The fruit of the Spirit" },
    { id: "churches", name: "The seven churches of Revelation" },
    { id: "plagues", name: "The ten plagues of Egypt" },
    { id: "armor", name: "The armor of God" },
    { id: "i-am", name: "What Jesus said: “I am the…”" },
    { id: "cross-sayings", name: "The seven sayings from the cross" },
    { id: "deacons", name: "The seven chosen to serve in Acts 6" },
    { id: "refuge", name: "The six cities of refuge" },
    { id: "law", name: "The five books of the Law" },
  ];

  const byId = new Map(G.questions.map((q) => [q.id, q]));
  const answerIn = (question, name) => question?.answers.find((a) => a.name === name) ?? null;

  /** A saved day, tidied so that old or damaged saves cannot break a game. Empty when it is for another day, or for questions since moved. */
  function openDay(saved, day) {
    if (saved?.day !== day || saved.mix !== G.MIX || !Array.isArray(saved.results)) return { day, results: [], left: null };
    const results = saved.results.slice(0, 7).map((r) => (r && typeof r.name === "string" && Number.isFinite(r.people)
      ? { name: r.name, ref: String(r.ref ?? ""), tier: Math.min(5, Math.max(1, Number(r.tier) || 1)), people: r.people } : null));
    const left = Array.isArray(saved.left?.names) ? { id: String(saved.left.id), names: saved.left.names.filter((n) => typeof n === "string"), done: Boolean(saved.left.done) } : null;
    return { day, results, left };
  }

  /** Adds a finished day to the streak. A day that ends after midnight, or in an old tab, never sets it back. */
  const keepStreak = (last, day) => {
    // Days ahead of today mean the clock was wrong and has been put right. Keep the count, and carry on from today.
    if (last?.day > day + 1) return { day, count: last.count };
    return last?.day > day ? last : G.nextStreak(last, day);
  };

  /** The streak as it stands today: still alive if finishing today would add to it. */
  function streakNow(last, day) {
    if (!last?.count) return 0;
    if (last.day >= day) return last.count;
    return G.nextStreak(last, day).count > last.count ? last.count : 0;
  }

  /** What Your table says about the days played. `days` is { day: { fed, baskets } }. */
  function table(days, streak) {
    const list = Object.entries(days ?? {}).map(([day, d]) => ({ day: Number(day), fed: Number(d?.fed) || 0, baskets: Number(d?.baskets) || 0 }));
    const best = list.reduce((top, d) => (d.fed > (top?.fed ?? 0) ? d : top), null);
    return { played: Math.max(list.length, streak?.count ?? 0), fed: list.reduce((n, d) => n + d.fed, 0), baskets: list.reduce((n, d) => n + d.baskets, 0), best };
  }

  /** The question with the most answers makes the best one to gather leftovers from. */
  const leftovers = (questions) => questions.reduce((most, q) => (q.answers.length > most.answers.length ? q : most));
  const baskets = (left) => Math.min(BASKETS, left?.names.length ?? 0);

  /** Every accepted answer, rarest first, in groups. */
  const groups = (question) => [5, 4, 3, 2, 1].map((tier) => ({ tier, answers: question.answers.filter((a) => a.tier === tier) })).filter((g) => g.answers.length);

  /**
   * Remembers a name given to a question. `met` is { questionId: { last, names } }.
   * `asked` is true for the answer to the question itself, and false for leftovers, which do not change what was "said last time".
   */
  function remember(met, id, name, asked) {
    const before = met?.[id] ?? { last: "", names: [] };
    return { ...met, [id]: { last: asked ? name : before.last, names: before.names.includes(name) ? before.names : [...before.names, name] } };
  }

  /** What someone said the last time they met this question, or null. */
  const lastTime = (met, question) => answerIn(question, met?.[question.id]?.last);

  const collections = (met) => SETS.filter((s) => byId.has(s.id)).map((s) => {
    const question = byId.get(s.id);
    const found = question.answers.filter((a) => met?.[s.id]?.names.includes(a.name)).map((a) => a.name);
    return { ...s, question, found, size: question.answers.length };
  });

  const words = (text) => [...text.matchAll(/[\p{L}\p{N}]+(?:[’'][\p{L}]+)*/gu)].map((m) => ({ text: G.tidy(m[0]) || m[0].toLowerCase(), from: m.index, to: m.index + m[0].length }));

  /** Where an answer appears in its verse, as [from, to], or null when the verse words it differently. */
  function find(verse, answer) {
    const all = words(verse);
    const same = (said, word) => said === word || (word.length > 3 && (said === `${word}s` || `${said}s` === word || said === `${word}es`));
    // Failing the whole name, "James, son of Alphaeus" is still worth marking at "James".
    const [first, rest] = G.tidy(answer.name.split(",")[0]).split(/ (?:of|the) /);
    for (const spelling of [...answer.spellings, first, rest].filter((s) => s?.length > 1)) {
      const parts = spelling.split(" ");
      const at = all.findIndex((_, i) => parts.every((part, j) => all[i + j] && same(all[i + j].text, part)));
      if (at >= 0) return [all[at].from, all[at + parts.length - 1].to];
    }
    return null;
  }

  /** People first, then places, then things: a phrase is harder to carry away than a name. */
  const nameable = (question) => ["who", "where", "thing", "book"].findIndex((k) => question.kind.split(",")[0] === k) >>> 0;

  /**
   * A rare name to take away from these questions, one the player did not give.
   * `verseOf(ref)` lets it prefer a verse that really says the name.
   */
  function worth(questions, given, seed, verseOf = () => "") {
    const all = questions.flatMap((q) => q.answers.filter((a) => a.tier >= 4 && !given.includes(a.name) && a.name.length <= 30).map((answer) => ({ question: q, answer, order: nameable(q) })));
    const said = all.filter(({ answer }) => find(verseOf(answer.ref), answer));
    const pool = said.length ? said : all;
    const best = pool.filter((c) => c.answer.tier === 5).length ? pool.filter((c) => c.answer.tier === 5) : pool;
    const order = Math.min(...best.map((c) => c.order));
    return G.shuffled(best.filter((c) => c.order === order), seed)[0] ?? null;
  }

  const inTheme = (theme) => G.questions.filter((q) => !theme || q.themes.split(",").includes(theme));

  /** Practice questions for a theme, mixed, never starting with the one just asked. */
  function deck(theme, seed, justAsked = "") {
    const list = G.shuffled(inTheme(theme), seed);
    if (list.length > 1 && list[0].id === justAsked) list.push(list.shift());
    return list;
  }

  /** The calendar date of a day number, counted from today so it follows the player's own clock. */
  const dateOf = (day, now) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - (G.dayNumber(now) - day));

  /** "5 hours and 12 minutes" until the next midnight. */
  function untilNext(now) {
    const minutes = Math.max(1, Math.ceil((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()) / 60_000));
    const say = (n, unit) => (n ? `${n} ${unit}${n === 1 ? "" : "s"}` : "");
    return [say(Math.floor(minutes / 60), "hour"), say(minutes % 60, "minute")].filter(Boolean).join(" and ");
  }

  /** The result to share: no answers in it. */
  const shareText = (day, results, filled, link) => [G.shareText(day, results, ""), filled ? `\u{1F9FA} ${filled} of ${BASKETS} baskets of leftovers` : "", link].filter(Boolean).join("\n");

  /** Adds an answer someone believes in to their list, once. */
  function keepThought(list, thought) {
    const kept = Array.isArray(list) ? list : [];
    const same = (t) => t.id === thought.id && G.tidy(t.typed) === G.tidy(thought.typed);
    return kept.some(same) ? kept : [...kept, thought].slice(-200);
  }

  /** That list as plain text, ready to send to whoever looks after the questions. */
  function thoughtText(list) {
    const ids = [...new Set(list.map((t) => t.id))];
    return ["Small Lunch: answers I think are right", ...ids.map((id) => {
      const mine = list.filter((t) => t.id === id);
      return `${mine[0].prompt} [${id}]\n${mine.map((t) => `- ${t.typed}`).join("\n")}`;
    })].join("\n\n");
  }

  globalThis.LF_DAILY = {
    BASKETS, openDay, keepStreak, streakNow, table, leftovers, baskets, groups, remember, lastTime, collections,
    find, worth, inTheme, deck, dateOf, untilNext, shareText, keepThought, thoughtText, answerIn, question: (id) => byId.get(id) ?? null,
  };
})();

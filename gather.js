// Church mode rules: choosing questions, targets, scoring, moving through the opener, and what the big screen is told.
// No page or browser code in here, so it can be tested on its own. Load after game.js, words.js and themes.js.
//
// A session is plain data, so it can be saved as JSON at any moment and picked up again after a reload.
(() => {
  const G = globalThis.LF;
  const CROWD = 5000, BASKETS = 12, MOST_ROUNDS = 8;
  // What an answer is worth by rarity. A rare name is worth six common ones.
  const POINTS = [0, 1, 2, 3, 4, 6];
  const LENGTHS = { 3: { rounds: 1, seconds: 75 }, 5: { rounds: 3, seconds: 45 }, 10: { rounds: 5, seconds: 75 } };
  // weights: how readily a room thinks of an answer of each rarity. rate: new answers a minute while they come easily.
  // aim: how much of a round's target an ordinary room reaches.
  const ROOMS = {
    everyone: { name: "Everyone", weights: [0, 10, 6, 2.5, 0.9, 0.3], rate: 11, aim: 0.9 },
    kids: { name: "Mostly kids", weights: [0, 10, 4, 1.2, 0.3, 0.1], rate: 9, aim: 0.95 },
    well: { name: "People who know the Bible well", weights: [0, 10, 8, 5, 2.5, 1.1], rate: 13, aim: 0.87 },
  };
  const MIRACLE = {
    ref: "John 6:11",
    text: "And Jesus took the loaves; and when he had given thanks, he distributed to the disciples, and the disciples to them that were set down; and likewise of the fishes as much as they would.",
  };
  // Where the story goes next: the day after the miracle, the crowd came back. Used when no topic was chosen.
  const BREAD = {
    ref: "John 6:35", text: "And Jesus said unto them, I am the bread of life: he that cometh to me shall never hunger; and he that believeth on me shall never thirst.",
    bridge: "The next day the crowd came looking for more bread, and this is what he told them.", ask: "What are you most hungry for right now?",
  };
  // How long each stage of the miracle stays up when it plays by itself: long enough to read the verse aloud slowly.
  // The last one waits for the leader.
  const MIRACLE_SECONDS = [25, 8, 9];
  const LAST_STAGE = MIRACLE_SECONDS.length;
  // Phones that raise the target. Past this many, people mostly send the same answers, and nobody can push it out of reach.
  const MOST_PHONES = 40;

  const byId = new Map(G.questions.map((/** @type {LFQuestion} */ q) => [q.id, q]));
  /** @returns {LFQuestion} */
  const question = (/** @type {string} */ id) => byId.get(id);
  const themes = () => globalThis.LF_THEMES ?? [];
  const never = () => globalThis.LF_NOT_SUGGESTED ?? [];

  // ---------------------------------------------------------------- Bible passages
  // Every book, with the short forms people type.
  const BOOKS = `Genesis,gen,ge,gn|Exodus,exod,exo,ex|Leviticus,lev,lv|Numbers,num,nu,nm|Deuteronomy,deut,deu,dt|Joshua,josh,jos|Judges,judg,jdg|Ruth,rut,ru
1 Samuel,1 sam,1 sa,1 sm|2 Samuel,2 sam,2 sa,2 sm|1 Kings,1 kgs,1 ki|2 Kings,2 kgs,2 ki|1 Chronicles,1 chron,1 chr,1 ch|2 Chronicles,2 chron,2 chr,2 ch|Ezra,ezr|Nehemiah,neh,ne
Esther,esth,est|Job,jb|Psalm,psalms,ps,psa|Proverbs,proverb,prov,pro,pr|Ecclesiastes,eccles,eccl,ecc,ec|Song of Solomon,song of songs,song,songs,sos|Isaiah,isa,is|Jeremiah,jer
Lamentations,lam|Ezekiel,ezek,eze|Daniel,dan,dn|Hosea,hos|Joel,jl|Amos,am|Obadiah,obad,ob|Jonah,jon|Micah,mic|Nahum,nah|Habakkuk,hab|Zephaniah,zeph,zep|Haggai,hag|Zechariah,zech,zec|Malachi,mal
Matthew,matt,mat,mt|Mark,mrk,mk|Luke,luk,lk|John,jhn,jn|Acts,act|Romans,rom,ro|1 Corinthians,1 cor,1 co|2 Corinthians,2 cor,2 co|Galatians,gal,ga|Ephesians,eph|Philippians,phil,php|Colossians,col
1 Thessalonians,1 thess,1 thes,1 th|2 Thessalonians,2 thess,2 thes,2 th|1 Timothy,1 tim,1 ti|2 Timothy,2 tim,2 ti|Titus,tit|Philemon,phlm,philem|Hebrews,heb|James,jas,jam|1 Peter,1 pet,1 pt|2 Peter,2 pet,2 pt
1 John,1 jn,1 jhn|2 John,2 jn|3 John,3 jn|Jude,jud|Revelation,revelations,rev,rv`;
  /** @type {Map<string, string>} */
  const books = new Map();
  for (const line of BOOKS.split(/[|\n]/)) { const [name, ...short] = line.split(","); for (const s of [name.toLowerCase(), ...short]) books.set(s, name); }

  /** @typedef {{ book: string, from: [number, number], to: [number, number], label: string }} Passage */
  /**
   * "Luke 15", "Ruth", "1 Sam 16:7", "John 6:1-14" and "Genesis 6-9" become a range. Anything else is null.
   * @param {string} text @returns {Passage | null}
   */
  function readPassage(text) {
    const m = String(text).toLowerCase().replace(/[\u2013\u2014]/g, "-").replace(/(\d)\.(?=\d)/g, "$1:").replace(/\./g, " ").replace(/\s+/g, " ").trim()
      .replace(/^(?:the )?(?:book|gospel|letter) (?:of|to) (?:the )?/, "").replace(/^(first|1st|i) /, "1 ").replace(/^(second|2nd|ii) /, "2 ").replace(/^(third|3rd|iii) /, "3 ").replace(/^([123])(?=[a-z])/, "$1 ")
      .match(/^((?:[123] )?[a-z][a-z ]*?)(?: ?(\d{1,3})(?: ?: ?(\d{1,3}))?(?: ?- ?(?:(\d{1,3}) ?: ?)?(\d{1,3}))?)?$/);
    const book = m && books.get(m[1]);
    if (!book) return null;
    const [, , ch, v, endCh, end] = m.map((part, i) => (i > 1 && part ? Number(part) : part));
    const all = 999;
    if (!ch) return { book, from: [1, 1], to: [all, all], label: book };
    /** @type {[number, number]} */
    const from = [Number(ch), Number(v || 1)];
    /** @type {[number, number]} */
    let to = [Number(ch), Number(v || all)];
    if (end) to = v ? [Number(endCh || ch), Number(end)] : [Number(endCh || end), endCh ? Number(end) : all];
    const tail = `${v ? `:${v}` : ""}${end ? `-${endCh ? `${endCh}:` : ""}${end}` : ""}`;
    return { book, from, to, label: `${book} ${ch}${tail}` };
  }
  const before = (/** @type {number[]} */ a, /** @type {number[]} */ b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  /** Whether two passages share a verse. @param {Passage | null} a @param {Passage | null} b */
  const overlaps = (a, b) => Boolean(a && b && a.book === b.book && !before(a.to, b.from) && !before(b.to, a.from));

  /** Passages named in a question's own words: "Matthew 1–2 or Luke 1–2", "the book of Ruth". @param {string} text */
  function mentioned(text) {
    const found = [];
    for (const name of new Set(books.values())) {
      const at = new RegExp(`(?<![123] )\\b${name}\\b(?: \\d+(?::\\d+)?(?:[-\u2013]\\d+(?::\\d+)?)?)?`, "g");
      for (const [match] of text.matchAll(at)) {
        // A bare "John" or "James" is usually the man, so only count it as a book when the words say so.
        if (/\d$/.test(match) || new RegExp(`(?:book|books|gospel) of (?:\\w+ or )?${name}|in ${name}\\b`, "i").test(text)) found.push(readPassage(match));
      }
    }
    return found;
  }

  // ---------------------------------------------------------------- Choosing questions
  const tiers = (/** @type {LFQuestion} */ q, /** @type {number[]} */ ...which) => q.answers.filter((a) => which.includes(a.tier)).length;
  const easyOnes = (/** @type {LFQuestion} */ q) => tiers(q, 1, 2);
  // Words we would rather a volunteer did not have to put on a big screen: in any mixed room, and then with children.
  const GROWN = /prostitut|adulter|orgies|sexual|circumcis|concubin|\brape|incest/i;
  const NOT_FOR_KIDS = new RegExp(`${GROWN.source}|naked|\\bwomb\\b|\\bbreasts?\\b|eunuch|drunkenness|foreskin|harlot|seduc`, "i");
  /** The answers to a question that are not for this room. @param {LFQuestion} q @param {string} who */
  const grownUp = (q, who) => (who === "well" ? [] : q.answers.map((a) => a.name).filter((name) => (who === "kids" ? NOT_FOR_KIDS : GROWN).test(name)));
  const isHard = (/** @type {LFQuestion} */ q) => /a hard one/i.test(q.hint ?? "");
  /** Good enough to open with: most people in the room can think of something. @param {LFQuestion} q */
  const isEasy = (q) => tiers(q, 1) >= 3 && easyOnes(q) >= 6 && !isHard(q) && !grownUp(q, "everyone").length && !never().includes(q.id);

  /** Whether a question suits who is in the room. @param {LFQuestion} q @param {string} who @param {boolean} strict */
  function suits(q, who, strict) {
    if (never().includes(q.id)) return false;
    if (who === "well") return q.answers.length >= (strict ? 12 : 5);
    // Every Sunday school teaches the Ten Commandments, so they stay in for a mixed room.
    if (isHard(q) || (grownUp(q, who).length && !(who === "everyone" && q.id === "commandments"))) return false;
    if (who === "kids") return easyOnes(q) >= (strict ? 7 : 4);
    return easyOnes(q) >= (strict ? 6 : 3) && q.answers.length >= (strict ? 10 : 5);
  }

  /** What a leader typed or chose: a theme, a passage, plain words, or nothing. @param {string} topic */
  function readTopic(topic) {
    const text = String(topic ?? "").trim();
    if (!text) return null;
    const theme = themes().find((t) => t.key === text);
    if (theme) return { theme };
    const passage = readPassage(text);
    if (passage) return { passage };
    const words = G.tidy(text).split(" ").filter((/** @type {string} */ w) => w.length > 2 && !/^(?:the|and|for|with|from|about|what|name)$/.test(w));
    return words.length ? { words } : null;
  }

  const stem = (/** @type {string} */ word) => word.replace(/(?:(?<=.{5})ness|ies|ing|es|s|y)$/, "");
  /** How well a question fits the topic. 0 means it has nothing to do with it. @param {LFQuestion} q @param {ReturnType<typeof readTopic>} topic */
  function relevance(q, topic) {
    if (!topic) return 1;
    const own = q.themes.split(",");
    if (topic.theme) return own.includes(topic.theme.key) ? 1 + (own[0] === topic.theme.key ? 0.3 : 0) : 0;
    const words = `${q.prompt} ${q.hint ?? ""}`;
    if (topic.passage) {
      const hits = q.answers.filter((a) => overlaps(readPassage(a.ref), topic.passage)).length;
      const said = mentioned(words).some((p) => overlaps(p, topic.passage));
      return said || hits >= 2 ? (hits / q.answers.length) * 4 + Math.min(hits, 10) / 5 + (said ? 1.5 : 0) : 0;
    }
    const has = (/** @type {string} */ text, /** @type {string} */ w) => ` ${G.tidy(text)}`.includes(` ${stem(w)}`);
    let score = 0;
    for (const w of topic.words ?? []) {
      if (has(q.prompt, w)) score += 4;
      if (has(q.hint ?? "", w)) score += 1.5;
      if (themes().some((t) => own.includes(t.key) && has(t.name, w))) score += 1.5;
      score += Math.min(3, q.answers.filter((a) => a.spellings.some((s) => has(s, w))).length) * 0.6;
    }
    return score;
  }

  /** How much two questions share the same answers, 0 to 1. @param {LFQuestion} a @param {LFQuestion} b */
  function sameness(a, b) {
    const names = new Set(a.answers.map((x) => x.name));
    return b.answers.filter((x) => names.has(x.name)).length / Math.min(a.answers.length, b.answers.length);
  }

  /** A repeatable random number maker, so a choice can be tested. @param {number} seed */
  function dice(seed) {
    let s = seed | 0;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** "Romans 12" and "Psalm 139": fine for people who know the chapter, hard for a visitor. "The 5,000" is not one. @param {LFQuestion} q */
  const oneChapter = (q) => /(?<![\d,])\b\d{1,3}\b(?![,\d])/.test(q.prompt);
  /** How warm a welcome a question makes: broad, with plenty of answers that come to anyone. @param {LFQuestion} q */
  const warmth = (q) => (/\b(?:in the Bible|Bible story|Bible book)\b/.test(q.prompt) ? 0.9 : 0) + Math.min(tiers(q, 1), 10) / 8 - (oneChapter(q) ? 1.5 : 0);

  /** How good a question is for this room, apart from its topic. @param {LFQuestion} q @param {string} who */
  function quality(q, who) {
    if (who === "well") return Math.min(q.answers.length, 25) / 25 + Math.min(tiers(q, 4, 5), 10) / 10;
    const share = easyOnes(q) / q.answers.length;
    return Math.min(easyOnes(q), 12) / 8 + share * (who === "kids" ? 1 : 0.4) + Math.min(q.answers.length, 20) / 40 - (oneChapter(q) ? 0.5 : 0);
  }

  /**
   * The best question for one place in the list, or null.
   * @param {{ topic: ReturnType<typeof readTopic>, who: string, random: () => number, near: string[] }} want
   * @param {string[]} taken ids already in the list @param {string[]} avoid ids the leader has moved on from @param {boolean} opener
   */
  function best(want, taken, avoid, opener) {
    const chosen = taken.map(question).filter(Boolean);
    const fits = (/** @type {LFQuestion} */ q) => !never().includes(q.id) && !taken.includes(q.id) && !avoid.includes(q.id) && !chosen.some((c) => sameness(c, q) > 0.5);
    const score = (/** @type {LFQuestion} */ q, /** @type {number} */ related) => related * (want.topic?.passage || want.topic?.words ? 1.6 : 1) + quality(q, want.who) + want.random() * (want.topic?.passage ? 0.5 : 1.8)
      - chosen.reduce((sum, c) => sum + sameness(c, q) * 2, 0) - (chosen.at(-1)?.kind === q.kind ? 0.4 : 0) + (opener ? warmth(q) : 0);
    // First what fits the topic and the room, then the same kind of story, then anything that suits the room.
    const passes = [
      // A question that is mostly about the leader's own passage comes before a better party question that barely touches it.
      // One awkward answer does not rule it out for a mixed room. The setup page points it out.
      (/** @type {LFQuestion} */ q) => {
        const related = want.topic?.passage || want.topic?.words ? relevance(q, want.topic) : 0;
        return related >= 3.5 && (suits(q, want.who, false) || (want.who === "everyone" && grownUp(q, want.who).length === 1 && easyOnes(q) >= 5)) ? related : 0;
      },
      (/** @type {LFQuestion} */ q) => (suits(q, want.who, true) ? relevance(q, want.topic) : 0),
      (/** @type {LFQuestion} */ q) => (suits(q, want.who, false) ? relevance(q, want.topic) : 0),
      (/** @type {LFQuestion} */ q) => (suits(q, want.who, true) && q.themes.split(",").some((t) => want.near.includes(t)) ? 0.5 : 0),
      (/** @type {LFQuestion} */ q) => (suits(q, want.who, true) ? 0.1 : 0),
    ];
    for (const pass of passes) {
      const list = G.questions.filter((/** @type {LFQuestion} */ q) => fits(q) && (!opener || isEasy(q))).map((/** @type {LFQuestion} */ q) => ({ q, related: pass(q) }))
        .filter((/** @type {{ related: number }} */ c) => c.related > 0).map((/** @type {{ q: LFQuestion, related: number }} */ c) => ({ q: c.q, score: score(c.q, c.related) }));
      if (list.length) return list.reduce((/** @type {{ score: number }} */ a, /** @type {{ score: number }} */ b) => (b.score > a.score ? b : a)).q.id;
    }
    return null;
  }

  /** Themes that sit closest to a topic, so a short list can be filled with something related. @param {ReturnType<typeof readTopic>} topic */
  function nearThemes(topic) {
    if (!topic) return [];
    /** @type {Map<string, number>} */
    const sum = new Map();
    for (const q of G.questions) {
      const r = relevance(q, topic);
      if (r > 0) q.themes.split(",").forEach((/** @type {string} */ t, /** @type {number} */ i) => sum.set(t, (sum.get(t) ?? 0) + r / (i + 1)));
    }
    if (topic.passage) for (const t of themes()) if (t.name.includes(topic.passage.book)) sum.set(t.key, (sum.get(t.key) ?? 0) + 3);
    return [...sum].sort((a, b) => b[1] - a[1]).slice(0, topic.theme ? 3 : 2).map(([key]) => key);
  }

  /**
   * Chooses questions. `keep` holds the ones the leader picked by hand, in their places, with null for the rest.
   * The first question is always one most people can answer, unless the leader chose it.
   * @param {{ topic?: string, who?: string, rounds: number, seed?: number, keep?: (string | null)[], avoid?: string[] }} options
   * @returns {string[]}
   */
  function suggest({ topic = "", who = "everyone", rounds, seed = 1, keep = [], avoid = [] }) {
    const read = readTopic(topic);
    const want = { topic: read, who, random: dice(seed), near: nearThemes(read) };
    const kept = keep.slice(0, rounds);
    const list = Array.from({ length: rounds }, (_, i) => kept[i] ?? null);
    /** @returns {string[]} */
    const taken = () => list.filter((id) => id !== null);
    if (rounds) list[0] ??= best(want, taken(), avoid, true);
    for (let i = 0; i < rounds; i++) list[i] ??= best(want, taken(), avoid, false) ?? best(want, taken(), [], false);
    if (!kept[0] && list[0] && !isEasy(question(list[0]))) {
      const swap = list.findIndex((id, i) => id && !kept[i] && isEasy(question(id)));
      if (swap > 0) [list[0], list[swap]] = [list[swap], list[0]];
      else { list[0] = null; list[0] = best(want, taken(), avoid, true) ?? best(want, taken(), [], true); }
    }
    return taken();
  }

  /**
   * Another question for one place in the list.
   * @param {string[]} list @param {number} at @param {{ topic?: string, who?: string, seed?: number, avoid?: string[] }} options
   */
  function swap(list, at, { topic = "", who = "everyone", seed = 1, avoid = [] } = {}) {
    const read = readTopic(topic);
    const want = { topic: read, who, random: dice(seed), near: nearThemes(read) };
    return best(want, list, avoid, at === 0) ?? best(want, list, [], at === 0) ?? list[at];
  }

  /** Every question that fits what was typed, best first. An empty search lists them all. @param {string} text */
  function search(text) {
    const topic = readTopic(text);
    if (String(text ?? "").trim() && !topic) return [];
    return G.questions.map((/** @type {LFQuestion} */ q) => ({ question: q, score: relevance(q, topic), note: never().includes(q.id) ? "Not one we suggest: it can divide a room or is not for children" : grownUp(q, "kids").length ? `Not for children: ${grownUp(q, "kids").join(", ")}` : "" }))
      .filter((/** @type {{ score: number }} */ r) => r.score > 0)
      .sort((/** @type {{ question: LFQuestion, score: number }} */ a, /** @type {{ question: LFQuestion, score: number }} */ b) => b.score - a.score || easyOnes(b.question) - easyOnes(a.question));
  }

  /**
   * How to close: a verse, a line that leads into the service, and something to talk about. `text` is empty when verses.js has it.
   * @param {string} topic @param {string[]} ids @param {boolean} miracle whether the room will already have read John 6:11
   */
  function closingFor(topic, ids, miracle = true) {
    const read = readTopic(topic);
    if (!read) return { ...BREAD };
    /** @type {Map<string, number>} */
    const sum = new Map(nearThemes(read).map((key, i) => [key, 2 - i]));
    for (const id of ids) question(id)?.themes.split(",").forEach((t, i) => sum.set(t, (sum.get(t) ?? 0) + 1 / (i + 1)));
    const [key] = [...sum].sort((x, y) => y[1] - x[1])[0] ?? [];
    // For a passage or a word, a theme's verse is only right when it comes from the same book, or the theme goes by that name.
    // Otherwise the bread of life is, because the room has just watched the bread being shared.
    const near = themes().find((t) => t.key === key);
    const theme = read.theme ?? (read.passage ? themes().find((t) => overlaps(readPassage(t.verse), read.passage)) ?? (readPassage(near?.verse ?? "")?.book === read.passage.book ? near : null)
      : themes().find((t) => (read.words ?? []).some((/** @type {string} */ w) => ` ${G.tidy(t.name)}`.includes(` ${stem(w)}`))));
    if (!theme) return { ...BREAD };
    return { ref: miracle && theme.verse === "John 6:9-11" ? "John 6:9" : theme.verse, text: "", bridge: theme.bridge, ask: theme.ask };
  }

  /**
   * The words that belong under a closing reference. Words kept from another reference are never shown under this one.
   * @param {string} ref what the leader typed @param {null | undefined | { for: string, text: string }} own words they pasted, and the reference they were pasted for
   * @param {string} found the game's own words for this reference, or ""
   * @returns {{ text: string, from: "leader" | "game" | "", spare: boolean }} spare: they have pasted words that were for a different reference
   */
  function closingWords(ref, own, found = "") {
    const same = own && own.text.trim() && passageKey(own.for) === passageKey(ref);
    if (same) return { text: own.text, from: "leader", spare: false };
    return { text: found, from: found ? "game" : "", spare: Boolean(own?.text.trim() && passageKey(ref)) };
  }
  /** "john 3.16" and "John 3:16" are the same reference. @param {string} ref */
  const passageKey = (ref) => readPassage(ref)?.label ?? G.tidy(ref ?? "");

  /** About how long an opener runs, in minutes, with reading aloud and a pause to enjoy each result. @param {{ rounds: number, seconds: number, miracle: boolean }} plan */
  const minutes = ({ rounds, seconds, miracle }) => (30 + rounds * (seconds + 20) + (miracle ? 56 : 10) + 25) / 60;

  // ---------------------------------------------------------------- Targets and scoring
  // Shares are in tens and scores in fives, so a church never sees 1,666 people fed.
  const tens = (/** @type {number} */ n) => Math.round(n / 10) * 10;
  /** Splits a whole number into equal whole parts that add back up to it exactly. @param {number} total @param {number} parts */
  const split = (total, parts) => Array.from({ length: parts }, (_, i) => tens((total * (i + 1)) / parts) - tens((total * i) / parts));

  /**
   * How many points an ordinary room should find. New answers come quickly at first and slow down as the easy ones go.
   * Phones let many people answer at once, so more players find more, though they mostly think of the same things.
   * @param {LFQuestion} q @param {number} seconds @param {string} who @param {number} players phones that have really answered
   */
  function expected(q, seconds, who, players = 0) {
    const { weights, rate } = ROOMS[/** @type {"everyone"} */ (who)] ?? ROOMS.everyone;
    const pull = 12, phones = Math.min(MOST_PHONES, players);
    let reach = 0;
    for (let t = 0; t < seconds; t++) {
      const left = q.answers.reduce((sum, a) => sum + weights[a.tier] * Math.exp(-weights[a.tier] * reach), 0);
      reach += ((rate / 60) * (1 + Math.sqrt(phones) / 4)) / (left + pull);
    }
    return q.answers.reduce((sum, a) => sum + POINTS[a.tier] * (1 - Math.exp(-weights[a.tier] * reach)), 0);
  }

  /** Points that feed a whole round. Never more than nine tenths of what is there to find. @param {LFQuestion} q @param {number} seconds @param {string} who @param {number} players */
  function target(q, seconds, who = "everyone", players = 0) {
    const most = q.answers.reduce((sum, a) => sum + POINTS[a.tier], 0);
    const { aim } = ROOMS[/** @type {"everyone"} */ (who)] ?? ROOMS.everyone;
    return Math.max(3, Math.min(Math.round(expected(q, seconds, who, players) / aim), Math.floor(most * 0.9)));
  }

  /** @typedef {{ name: string, tier: number, side: number, custom?: boolean, leader: boolean, by: string[] }} Found */
  /** gone: answers the leader took off the screen, so phones cannot put them straight back. */
  /** @typedef {{ id: string, target: number, found: Found[], done?: boolean, gone?: string[] }} Round */
  /**
   * @typedef {{ v: 1, made: number, church: string, who: string, seconds: number, miracle: boolean, auto: boolean, sides: string[] | null, startsAt: number | null,
   *   closing: { ref: string, text: string, bridge: string, ask: string, custom: string, cause: null | { name: string, url: string } },
   *   rounds: Round[], round: number, phase: "welcome" | "question" | "reveal" | "total" | "miracle" | "closing", step: number, black: boolean,
   *   clock: "waiting" | "running" | "paused" | "over", left: number, since: number, early?: boolean }} Session
   */

  const clean = (/** @type {unknown} */ text, /** @type {number} */ most) => String(text ?? "").replace(/\s+/g, " ").trim().slice(0, most);
  const link = (/** @type {unknown} */ url) => {
    const text = clean(url, 300);
    if (!text) return "";
    const whole = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
    return /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(whole) ? whole : "";
  };

  /** Starts a session from the leader's choices. @param {any} setup @param {number} now @returns {Session} */
  function create(setup, now) {
    const ids = (setup.questions ?? []).filter((/** @type {string} */ id) => byId.has(id)).slice(0, MOST_ROUNDS);
    if (!ids.length) throw new Error("A session needs at least one question");
    const c = setup.closing ?? {};
    const cause = setup.cause?.name || setup.cause?.url ? { name: clean(setup.cause.name, 80) || clean(setup.cause.url, 80), url: link(setup.cause.url) } : null;
    return {
      v: 1, made: now, church: clean(setup.church, 80), who: setup.who in ROOMS ? setup.who : "everyone",
      seconds: Math.max(10, Math.min(300, Number(setup.seconds) || 45)), miracle: setup.miracle !== false, auto: setup.auto !== false,
      sides: setup.sides ? [clean(setup.sides[0], 24) || "Left side", clean(setup.sides[1], 24) || "Right side"] : null,
      startsAt: setup.startsAt ?? null,
      closing: { ref: clean(c.ref, 60), text: clean(c.text, 700), bridge: clean(c.bridge, 200), ask: clean(c.ask, 200), custom: clean(c.custom, 240), cause },
      rounds: ids.map((/** @type {string} */ id) => ({ id, target: 0, found: [] })),
      round: 0, phase: "welcome", step: 0, black: false, clock: "waiting", left: 0, since: 0,
    };
  }

  const current = (/** @type {Session} */ s) => s.rounds[s.round];
  const currentQuestion = (/** @type {Session} */ s) => question(current(s).id);
  /** How many different phones have put a right answer up so far. Phones that only joined do not count. @param {Session} s */
  const answered = (s) => new Set(s.rounds.flatMap((r) => r.found.flatMap((f) => f.by))).size;
  /** Points that feed the round on screen. @param {Session} s */
  const aimFor = (s) => target(currentQuestion(s), s.seconds, s.who, answered(s));

  /** How one round went: people fed (by side), points, and baskets of leftovers. @param {Session} s @param {number} i */
  function roundScore(s, i) {
    const round = s.rounds[i];
    const halves = s.sides ? 2 : 1;
    const shares = split(CROWD / halves, s.rounds.length);
    const aim = Math.max(1, Math.ceil(round.target / halves));
    const points = Array(halves).fill(0);
    let baskets = 0;
    for (const f of round.found) {
      const side = halves === 2 ? f.side : 0;
      // Once everyone in this round has eaten, each new answer fills a basket.
      if (points[side] >= aim) baskets++;
      points[side] += POINTS[f.tier];
    }
    const fed = points.map((p) => Math.round((shares[i] * Math.min(1, p / aim)) / 5) * 5);
    return { fed, points: points.reduce((a, b) => a + b, 0), baskets, full: points.every((p) => p >= aim), share: shares[i] * halves };
  }

  /** The whole session so far. @param {Session} s */
  function score(s) {
    const all = s.rounds.map((_, i) => roundScore(s, i));
    const sides = [0, 1].map((side) => all.reduce((sum, r) => sum + (r.fed[side] ?? 0), 0));
    return { fed: sides[0] + sides[1], sides, baskets: Math.min(BASKETS, all.reduce((sum, r) => sum + r.baskets, 0)), rounds: all };
  }

  /**
   * Puts an answer on the screen. A person on a phone counts once for each answer; the leader's own entries count once too.
   * @param {Session} s @param {{ name: string, tier: number }} answer @param {{ side?: number, player?: string, custom?: boolean }} from
   * @returns {"new" | "again" | "already" | "gone"} again: someone else said it too. already: nothing changed. gone: the leader took it down.
   */
  function add(s, answer, { side = 0, player = "", custom = false } = {}) {
    const round = current(s);
    const same = round.found.find((f) => G.tidy(f.name) === G.tidy(answer.name));
    if (same) {
      if (!player || same.by.includes(player)) return "already";
      same.by.push(player);
      return "again";
    }
    if (player && round.gone?.includes(G.tidy(answer.name))) return "gone";
    if (!player && round.gone) round.gone = round.gone.filter((name) => name !== G.tidy(answer.name));
    round.found.push({ name: answer.name, tier: answer.tier, side: side === 1 ? 1 : 0, leader: !player, by: player ? [player] : [], ...(custom ? { custom: true } : {}) });
    return "new";
  }

  /** "Count it anyway": exactly the words the leader confirmed, at middle rarity. If the game knows them after all, they count as that answer. @param {Session} s @param {string} text @param {number} side */
  function addCustom(s, text, side = 0) {
    const name = clean(text, 60);
    if (!name) return null;
    const known = G.match(currentQuestion(s), name);
    if (known) return add(s, known, { side });
    return add(s, { name, tier: 3 }, { side, custom: true });
  }

  /** The answer that Undo would take back: the last one the leader put up, whatever phones have sent since. @param {Session} s */
  const lastOwn = (s) => current(s).found.findLast((f) => f.leader) ?? null;
  /**
   * With a name, takes that answer down whoever sent it. Without one, takes back the leader's own last answer;
   * if a phone has sent it too, it stays up for them.
   * @param {Session} s @param {string} [name] @returns {Found & { stays?: boolean } | null}
   */
  function undo(s, name) {
    const round = current(s);
    const one = name === undefined ? lastOwn(s) : round.found.find((f) => f.name === name);
    if (!one) return null;
    if (name === undefined && one.by.length) { one.leader = false; return { ...one, stays: true }; }
    round.found.splice(round.found.indexOf(one), 1);
    if (name !== undefined) round.gone = [...new Set([...(round.gone ?? []), G.tidy(name)])];
    return one;
  }

  // ---------------------------------------------------------------- The clock
  /** Seconds left. @param {Session} s @param {number} now */
  const left = (s, now) => (s.clock === "running" ? Math.max(0, s.left - Math.max(0, now - s.since) / 1000) : s.left);
  /** @param {Session} s @param {number} now */
  function start(s, now) {
    if (s.phase !== "question" || s.clock === "running" || s.clock === "over") return false;
    if (s.clock === "waiting") current(s).target ||= aimFor(s);
    Object.assign(s, { clock: "running", since: now });
    return true;
  }
  /** @param {Session} s @param {number} now */
  function pause(s, now) {
    if (s.clock !== "running") return false;
    Object.assign(s, { left: left(s, now), clock: "paused" });
    return true;
  }
  /** More time. After the clock has run out, this starts it again. @param {Session} s @param {number} now */
  function more(s, now, seconds = 15) {
    if (s.phase !== "question") return false;
    const extra = Math.min(600, left(s, now) + seconds);
    Object.assign(s, { left: extra, since: now, clock: s.clock === "over" ? "running" : s.clock });
    return true;
  }
  /** Stops the clock. The leader can still type in what they heard. @param {Session} s */
  function stop(s) {
    if (s.phase !== "question" || s.clock === "over") return false;
    if (s.clock === "waiting") current(s).target ||= aimFor(s);
    Object.assign(s, { left: 0, clock: "over" });
    return true;
  }
  /** Call often. True at the moment time runs out. @param {Session} s @param {number} now */
  const tick = (s, now) => s.clock === "running" && left(s, now) <= 0 && stop(s);

  // ---------------------------------------------------------------- Moving through it
  /** @param {Session} s @param {number} round */
  function open(s, round) {
    Object.assign(s, { round, phase: "question", step: 0, clock: "waiting", left: s.seconds });
    current(s).target = aimFor(s);
  }
  const hasMorePages = (/** @type {Session} */ s) => Boolean(s.closing.ask || s.closing.custom || s.closing.cause);
  /** Nothing comes after this screen. @param {Session} s */
  const atEnd = (s) => s.phase === "closing" && (s.step === 1 || !hasMorePages(s));
  /**
   * Seconds before this stage of the miracle moves on by itself, or null when it waits for the leader. Never behind a black screen.
   * @param {Session} s @param {number} shown seconds it has been up
   */
  const movesIn = (s, shown) => (s.phase === "miracle" && s.auto && !s.black && s.step < LAST_STAGE ? Math.max(0, MIRACLE_SECONDS[s.step] - shown) : null);
  const heardAnything = (/** @type {Session} */ s) => s.rounds.some((r) => r.found.length > 0);

  /**
   * The one "go on" button. Moves to whatever comes next and says whether anything changed.
   * @param {Session} s @param {number} now
   */
  function next(s, now) {
    if (s.phase === "welcome") { open(s, 0); return true; }
    if (s.phase === "question") {
      if (s.clock === "waiting") return start(s, now);
      // While the clock runs, going on only stops it, so a nervous second press never loses a question.
      if (s.clock === "running") return stop(s);
      Object.assign(s, { phase: "reveal", clock: "over", left: 0 });
      current(s).done = true;
      return true;
    }
    if (s.phase === "reveal") {
      if (s.round + 1 < s.rounds.length) open(s, s.round + 1);
      else Object.assign(s, { phase: "total", step: 0 });
      return true;
    }
    if (s.phase === "total") { Object.assign(s, { phase: s.miracle ? "miracle" : "closing", step: 0 }); return true; }
    if (s.phase === "miracle") { Object.assign(s, s.step < LAST_STAGE ? { step: s.step + 1 } : { phase: "closing", step: 0 }); return true; }
    if (atEnd(s)) return false;
    s.step = 1;
    return true;
  }

  /** Goes back one, only where nothing the room has done would be lost. @param {Session} s */
  function back(s) {
    if (s.phase === "question") {
      if (s.clock !== "waiting" || current(s).found.length) return false;
      if (s.round === 0) Object.assign(s, { phase: "welcome", step: 0 });
      else Object.assign(s, { round: s.round - 1, phase: "reveal", clock: "over", left: 0 });
      return true;
    }
    if (s.phase === "reveal") { Object.assign(s, { phase: "question", clock: "over", left: 0 }); return true; }
    if (s.phase === "total") { Object.assign(s, { phase: "reveal", round: s.rounds.length - 1 }); return true; }
    // Going back to read something again means going by hand from here, or it would move on under them.
    if (s.phase === "miracle") { Object.assign(s, { auto: false }, s.step ? { step: s.step - 1 } : { phase: "total" }); return true; }
    if (s.phase === "closing") {
      if (s.step) s.step = 0;
      else if (s.early) return false;
      else Object.assign(s, s.miracle ? { phase: "miracle", step: LAST_STAGE } : { phase: "total", step: 0 });
      return true;
    }
    return false;
  }

  /**
   * Leaves this question. With nothing found it is dropped and the others share its people; otherwise what was found still counts.
   * The only question left is swapped for `spare` instead.
   * @param {Session} s @param {string} spare
   */
  function skip(s, spare) {
    if (s.phase !== "question") return false;
    if (current(s).found.length) current(s).done = true;
    else if (s.rounds.length > 1) {
      s.rounds.splice(s.round, 1);
      s.round--;
    } else {
      if (!byId.has(spare)) return false;
      s.rounds[0] = { id: spare, target: 0, found: [] };
      s.round = -1;
    }
    if (s.round + 1 < s.rounds.length) open(s, s.round + 1);
    else Object.assign(s, { phase: "total", step: 0, clock: "over", left: 0 });
    return true;
  }

  /** The service has to start: keep what was found, share the hillside between the rounds that were played, and close. @param {Session} s */
  function finish(s) {
    if (s.phase === "closing") return false;
    if (heardAnything(s)) s.rounds = s.rounds.filter((r) => r.found.length > 0);
    Object.assign(s, { round: s.rounds.length - 1, phase: "closing", step: 0, clock: "over", left: 0, black: false, early: true });
    return true;
  }

  // ---------------------------------------------------------------- What the big screen and phones are told
  /** True only when every accepted answer is up. @param {Session} s */
  const allFound = (s) => { const said = new Set(current(s).found.map((f) => G.tidy(f.name))); return currentQuestion(s).answers.every((a) => said.has(G.tidy(a.name))); };
  /** Two or three rare answers nobody gave, or common ones when those are all that is left. The same ones every time for the same round. @param {Session} s */
  function unsaid(s) {
    const q = currentQuestion(s);
    const said = new Set(current(s).found.map((f) => G.tidy(f.name)));
    const random = dice(s.made + s.round * 7919);
    // The screen never volunteers one of these, whoever is in the room.
    const awkward = grownUp(q, "kids");
    const rest = q.answers.filter((a) => !said.has(G.tidy(a.name)) && a.name.length <= 40 && !awkward.includes(a.name)).map((a) => ({ a, luck: random() })).sort((x, y) => x.luck - y.luck).map((x) => x.a);
    // One that some people will recognise, then the ones hardly anyone knows.
    const picked = [...rest.filter((a) => a.tier === 4).slice(0, 1), ...rest.filter((a) => a.tier === 5).slice(0, 2)];
    const rare = rest.some((a) => a.tier >= 3);
    for (const a of [...rest].sort((x, y) => y.tier - x.tier)) if (picked.length < 3 && (a.tier >= 3 || !rare) && !picked.includes(a)) picked.push(a);
    return picked.map(({ name, ref, tier }) => ({ name, ref, tier }));
  }

  /**
   * The message for the stage, the preview and phones. See docs/DESIGN.md. It never holds a wrong answer or who said what.
   * @param {Session} s @param {number} now @param {{ join?: any, sound?: boolean, phones?: boolean }} extra phones: whether answers from phones are being taken
   */
  function stateOf(s, now, { join = null, sound = true, phones = true } = {}) {
    const total = score(s);
    const q = currentQuestion(s);
    const asking = s.phase === "question" || s.phase === "reveal";
    const after = s.phase === "miracle" || (s.phase === "closing" && s.miracle);
    const everyone = after && (s.phase === "closing" || s.step >= 1);
    const full = after && (s.phase === "closing" || s.step >= 2);
    const round = asking ? total.rounds[s.round] : null;
    return {
      v: 1, phase: s.black ? "black" : s.phase, step: s.step, church: s.church,
      round: s.phase === "welcome" ? 0 : s.round + 1, rounds: s.rounds.length,
      questionId: asking ? q.id : "", prompt: asking ? q.prompt : "", hint: asking ? q.hint ?? "" : "",
      seconds: s.seconds, left: asking ? Math.round(left(s, now) * 10) / 10 : 0, running: s.clock === "running", clock: s.clock,
      fed: everyone ? CROWD : total.fed, brought: total.fed, roundFed: round ? round.fed.reduce((a, b) => a + b, 0) : 0, roundFull: Boolean(round?.full), roundBaskets: round?.baskets ?? 0,
      baskets: full ? BASKETS : total.baskets, target: asking ? current(s).target : 0,
      found: asking ? current(s).found.map((f) => ({ name: f.name, tier: f.tier, count: f.by.length + (f.leader ? 1 : 0), side: f.side })) : [],
      ...(asking && q.answers.length <= 14 ? { size: q.answers.length + current(s).found.filter((f) => f.custom).length } : {}),
      unsaid: s.phase === "reveal" ? unsaid(s) : [], allFound: s.phase === "reveal" && allFound(s),
      sides: s.sides ? s.sides.map((name, i) => ({ name, fed: everyone ? CROWD / 2 : total.sides[i] })) : null,
      startsIn: s.phase === "welcome" && s.startsAt ? Math.max(0, Math.round((s.startsAt - now) / 1000)) : null,
      miracle: s.miracle ? MIRACLE : null, closing: s.closing, pages: hasMorePages(s) ? 2 : 1, join, sound, phones,
    };
  }

  // ---------------------------------------------------------------- What the leader says
  const NUMBERS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight"];
  const spoken = (/** @type {string} */ prompt) => prompt.charAt(0).toLowerCase() + prompt.slice(1);
  /** A prompt as a sentence. Some already end with a quotation. @param {string} prompt */
  const sentence = (prompt) => `${spoken(prompt)}${/[.?!\u2026][\u201d\u2019"')]?$/.test(prompt) ? "" : "."}`;
  const list = (/** @type {string[]} */ names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

  /** One plain line for this moment. @param {Session} s @param {{ phones?: boolean }} extra */
  function line(s, { phones = false } = {}) {
    const q = currentQuestion(s);
    if (s.phase === "welcome") {
      const how = phones ? "Call out your answers, or send them from your phone." : "Call out your answers and I'll type them in.";
      return `Welcome. There are 5,000 hungry people on this hillside, and we're going to feed them together. ${how} The ones hardly anyone remembers feed the most.`;
    }
    if (s.phase === "question") {
      const { found, target: aim } = current(s);
      if (s.clock === "waiting") {
        const which = s.rounds.length === 1 ? "Here's your question" : s.round === 0 ? "Here's the first one" : s.round + 1 === s.rounds.length ? "Last one" : `Question ${NUMBERS[s.round + 1]}`;
        return `${which}: ${sentence(q.prompt)} ${s.sides && s.round === 0 ? `This half of the room is ${s.sides[0]}, and that half is ${s.sides[1]}. ` : ""}Call out anything you can think of.`;
      }
      if (s.clock === "over") return "That's time. Let me get the last few in, and we'll see how many that fed.";
      const last = found.at(-1);
      if (!last) return "What comes to mind first? Just call it out.";
      if (last.tier === 5) return `${last.name}. Hardly anyone remembers that one. What else?`;
      if (roundScore(s, s.round).full) return "This part of the hill has eaten. Every answer from here fills a basket.";
      if (last.tier === 4) return `${last.name}. That's a good one. What else?`;
      return aim && roundScore(s, s.round).points / aim > 0.7 ? "Nearly there. Any more?" : "Keep them coming. Who else can you think of?".replace("Who", q.kind.startsWith("who") ? "Who" : "What");
    }
    if (s.phase === "reveal") {
      const fed = roundScore(s, s.round).fed.reduce((a, b) => a + b, 0);
      const missed = unsaid(s).map((a) => a.name.replace(/^(?:The|An?) /, (the) => the.toLowerCase()));
      return `${fed ? `That fed ${G.people(fed)}.` : "That was a hard one, and that's all right."}${missed.length ? ` ${missed.length === 1 ? "One" : "A few"} nobody said: ${list(missed)}.` : allFound(s) ? " You found every one of them." : ""}`;
    }
    const { fed } = score(s);
    if (s.phase === "total") return fed >= CROWD ? "Between us, we fed every person on that hillside." : `Between us, we brought enough for ${fed.toLocaleString("en-US")}. There are 5,000 people on the hillside.`;
    if (s.phase === "miracle") {
      return [
        "Now listen to what happened with five loaves and two fish.",
        fed >= CROWD ? "Everyone ate as much as they wanted." : "And everyone ate. Not just the ones we had enough for.",
        "When they gathered up what was left, it filled twelve baskets.",
        "It was never about having enough.",
      ][s.step];
    }
    if (s.step === 0) return s.closing.bridge || "Let's begin with this.";
    return s.closing.ask ? `Here is something to think about: ${spoken(s.closing.ask)}` : s.closing.custom || (s.closing.cause ? `If you'd like to help, ${s.closing.cause.name} is on the screen.` : "");
  }

  // ---------------------------------------------------------------- Saving and carrying on
  const save = (/** @type {Session} */ s, /** @type {number} */ now) => JSON.stringify({ ...s, left: left(s, now), since: now });
  /** Reads a saved session, with the clock paused where it was. Anything damaged gives null. @param {unknown} data @returns {Session | null} */
  function restore(data) {
    try {
      const s = JSON.parse(typeof data === "string" ? data : JSON.stringify(data));
      if (s?.v !== 1 || !Array.isArray(s.rounds) || !s.rounds.length || s.rounds.length > MOST_ROUNDS || !s.rounds[s.round]) return null;
      if (!["welcome", "question", "reveal", "total", "miracle", "closing"].includes(s.phase) || !s.closing || !Number.isFinite(s.left)) return null;
      if (!s.rounds.every((/** @type {Round} */ r) => byId.has(r.id) && Array.isArray(r.found) && r.found.every((f) => typeof f.name === "string" && POINTS[f.tier] && Array.isArray(f.by)))) return null;
      if (s.clock === "running") s.clock = "paused";
      return s;
    } catch { return null; }
  }

  globalThis.LF_GATHER = {
    CROWD, BASKETS, MOST_ROUNDS, POINTS, LENGTHS, ROOMS, MIRACLE, BREAD, MIRACLE_SECONDS, LAST_STAGE,
    readPassage, readTopic, relevance, isEasy, grownUp, easyOnes, suits, suggest, swap, search, closingFor, closingWords, minutes, link,
    split, expected, target, create, current, currentQuestion, roundScore, score, answered, add, addCustom, lastOwn, undo,
    left, start, pause, more, stop, tick, next, back, skip, finish, atEnd, movesIn, unsaid, allFound, stateOf, line, save, restore,
  };
})();

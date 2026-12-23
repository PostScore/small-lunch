# How Small Lunch is put together

Two games share one question bank, one hillside and one look.

- **Daily game** (`index.html`): one person, seven questions, rarer answers feed more of the 5,000.
- **Church mode** (`church.html` for the leader, `stage.html` for the big screen, `join.html` for phones): a room feeds the 5,000 together to open a service.

## Principles
1. The room is never ranked or embarrassed. No names, no player leaderboard, no wrong answers on screen.
2. Church mode works with no phones and no internet. Phones are an extra.
3. Nothing a person types can reach the big screen unless it matched a real answer or the leader allowed it.
4. Spelling is never the challenge. Suggestions come from every name in the game, so they never hint at what is right.
5. No ads, no accounts, no tracking, no guilt about giving or missed days. No wheels, wagers, jackpots or other gambling feel.
6. Jesus is never drawn. The scene shows the crowd, the disciples, the boats and the baskets.
7. Plain words. No em dashes, no churchy jargon a visitor would not know, no exclamation-mark hype.

## Technical ground rules
- Plain HTML, CSS and JavaScript, classic scripts (no modules, no build, no framework). `index.html`, `church.html` and `stage.html` must work when double-clicked (`file://`).
- Globals: `LF` (rules and spelling), `LF_PAGE` (escape, store, settings, change, verse), `LF_THEMES`, `LF_NOT_SUGGESTED`, `LF_CHARITY`, `LF_answerBox`, `LF_createCrowd`, `LF_SOUNDS`, `LF_GATHER` (church rules), `LF_RELAY` (phones).
- Script order on a page: `config.js`, `questions.js`, `questions-2.js` to `questions-10.js`, `order.js`, `names.js`, `game.js`, `words.js`, `themes.js`, `page.js`, `answer-box.js`, then what the page needs. `verses.js` is never in the page: `LF_PAGE.verse(ref)` loads it when needed.
- Always put text through `LF_PAGE.escape` before using it as HTML.
- Always read answers with `LF.judge(question, typed)`:
  - `yes`: accept `answer`.
  - `maybe`: ask "Did you mean X?" and accept on a second Enter or a tap.
  - `known`: a real Bible answer that does not fit. Say so: "Paul is in the Bible, but doesn't fit this one."
  - `no`: not recognised. `close[0]`, when present, is a possible spelling to offer.
- `LF.suggest(question, typed)` returns up to three `{ name, also }`. Show `also` as "also called Dorcas". It returns nothing for questions whose answers are phrases.
- The answer field is always `LF_answerBox(host, { question, onAnswer(answer, typed), onMiss(typed, verdict), label, button, help, placeholder })` from `answer-box.js`. It does the suggestions, "Did you mean" and messages, and returns `{ input, say, clear, focus, read, ask(question), lock(on) }`. Every page links `base.css` first (fonts, colours, buttons, fields, answer box).
- Motion respects `prefers-reduced-motion`. Text contrast at least 4.5 to 1. Everything works by keyboard and is announced to screen readers.

## Look
Keep the existing identity: Young Serif for headings, Figtree for everything else, the colours in `style.css` (`--ink`, `--paper`, `--leaf`, `--bread`, `--crust`, `--lake`), warm, sunlit and storybook-like. No gradients on text, no glass cards, no emoji as interface icons, no all-caps labels.

## The scene (`crowd.js`)
`LF_createCrowd(canvas, options?)` returns:
- `feed(target, onCount, instant)`: light up the crowd to `target` people (0 to 5,000), calling `onCount(n)` as it climbs.
- `feedSides(left, right, onCount, instant)`: the same with the hill split down the middle, up to 2,500 each side.
- `arrive(share, instant)`: how much of the crowd has gathered on the hill, 0 to 1 (countdown screen). Starts at 1.
- `baskets(n, instant)`: 0 to 12 full baskets standing in the foreground.
- `hour(t)`: 0 is bright afternoon, 1 is golden sunset. `feed` moves it gently by itself unless `options.hour` is `"manual"`.
- `celebrate()`: a joyful few seconds after everyone is fed.
- `destroy()`.
`options.stage: true` means a 1920 by 1080 projector: the upper 48% must stay calm (sky and hills) because words sit on it.

## Sounds (`sounds.js`)
`LF_SOUNDS.play(name)` with `right`, `rare`, `no`, `tick`, `start`, `basket`, `finish`, `gather`; `LF_SOUNDS.on(true | false)`. Made with Web Audio, soft and warm (plucked strings, wood, low bells). Safe to call before the browser allows sound, and never needed to follow the game.

## Church mode rules (`gather.js`, no page code, tested)
- A session is 1 to 8 rounds. Each round has a question and an equal share of 5,000 (shares add up to exactly 5,000).
- Every different right answer the room finds adds points by rarity (1, 2, 3, 4, 6). A round's crowd is fully fed at its target, set from the question, the seconds and the chosen difficulty so an ordinary room lands between 60% and 100%.
- Answers past the target fill baskets of leftovers, up to twelve.
- **The miracle:** at the end the room sees what it brought ("You brought enough for 3,850"), then John 6:11, then the rest of the hillside is fed and twelve baskets stand full. "It was never about having enough." Leaders can turn this off.
- Optional two sides (left and right of the room, names editable). Off unless chosen.

## What the big screen is told (`state`)
```
{ v: 1, phase: "welcome" | "question" | "reveal" | "total" | "miracle" | "closing" | "black",
  church, round, rounds, questionId, prompt, hint, seconds, left, running,
  fed, baskets, target, found: [{ name, tier, count, side }], size, unsaid: [{ name, ref, tier }],
  sides: null | [{ name, fed }, { name, fed }],
  startsIn, closing: { ref, text, bridge, ask, custom, cause: null | { name, url } },
  join: null | { code, url, count } }
```
Also sent: `step`, `clock`, `brought`, `roundFed`, `roundFull`, `roundBaskets`, `miracle`, `pages`, `sound`, `allFound`, `phones`. `gather.js` (`stateOf`) is the source of truth.
`left` is the seconds remaining when the message was sent; the receiver counts down from there while `running`. `size` is the number of accepted answers, sent only for questions with 14 or fewer so the screen can show empty places.

The leader's page owns the game. It sends `state` to the stage window and its own preview with `postMessage({ loaves: state }, "*")`, and through the relay when phones are on. The stage accepts messages only from its opener or parent. Its "ready" message says `empty` when it has nothing to show, and the leader then sends the picture again.

## Phones (`tools/serve.mjs`, `relay.js`, `join.html`)
The server is a small relay with no accounts and no stored data. It keeps rooms in memory and forgets them.
- `POST /api/rooms` gives `{ code, key }`. Codes are four letters without lookalikes or words.
- `GET /api/rooms/CODE/host` (header `x-key`): a stream of `answer` and `count` events for the leader.
- `POST /api/rooms/CODE/state` (header `x-key`): the leader's latest `state`, passed to everyone watching.
- `GET /api/rooms/CODE/watch?p=PLAYER` (event stream): `state` events, starting with the latest. Without `p` the watcher is a big screen, not a player.
- `POST /api/rooms/CODE/answer` with `{ player, round, text, side }`: passed to the leader.

`relay.js` gives the pages `LF_RELAY`:
- `available()`: promise of true when a server is there.
- `host({ onAnswer({ player, round, text, side }), onCount(n), onTrouble(message) })`: promise of `{ code, url, qr, push(state), close() }`, where `qr` is an SVG string.
- `watch(code, { player, onState, onTrouble })` returns `{ answer({ round, text, side }), close() }`.
- `qr(text)`: an SVG string for any link.

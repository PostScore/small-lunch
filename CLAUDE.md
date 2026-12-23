# Small Lunch

A Bible game built on the feeding of the 5,000. Two ways to play: a daily game for one person, and church mode, where a whole room opens a service together.

Read `docs/DESIGN.md` for how the parts fit together.

## Commands
- Run it: `npm start`, then open http://localhost:5195 (daily) or http://localhost:5195/church (church mode)
- Run it so phones on the same Wi-Fi can join: `npm run church`, or double-click "Start church mode"
- Build the Windows app: `npm run exe` makes `dist/Small Lunch.exe` and `dist/Licenses.txt` (not kept in git). Rebuild it after any change to the game.
- Test it: `npm test` (also `npm run lint`, `npm run typecheck`)
- After editing questions or themes: `node tools/check-refs.mjs` (add file numbers for part of the bank), then `node tools/build-verses.mjs`
- Search the whole Bible text: `node tools/find.mjs "word|word"`

## How it fits together
- Plain HTML, CSS and JavaScript with no build step. The daily game and church mode also open by double-clicking, so scripts are ordinary scripts, not modules.
- Questions: `questions.js` to `questions-10.js`. Rules: `game.js` (scoring, accepting answers) and `words.js` (suggestions, "Did you mean").
- Shared: `base.css`, `page.js`, `answer-box.js`, `crowd.js` (the hillside), `sounds.js`, `themes.js`, `verses.js` (generated, never edit by hand), `names.js` (other names and King James wording that count in every question).
- Daily game: `index.html`, `ui.js`, `daily*.js`. Church mode: `church.*` (leader), `stage.*` (big screen), `gather.js` (rules), `join.*` (phones), `relay.js`, `tools/server.mjs`. Windows app: `tools/app.mjs`, `tools/build-exe.mjs`.
- `config.js` holds the charity. Progress lives in the player's browser only, under keys that begin `loaves.`; renaming them would lose people's progress.

## Rules
- Pushing to `main` puts the web version live at https://postscore.github.io/small-lunch/ once the checks pass (`.github/workflows/checks.yml`). A new kind of file has to be added to the copy step there.
- This repository is public. Never commit anything private, and commit only with GitHub's noreply address.
- Keep every test silent. Test browsers must run muted.
- No secrets are needed.
- `order.js` says which questions come up on which day. Editing answers is safe. A new question has to be added there too, seven to a line. Changing days people may have started means raising `MIX` in `game.js`. Every question needs at least one rarity-5 answer.
- Every answer needs one verse that shows it is right. Turning down a right answer is worse than anything else the game can do.
- The Bible text is the King James Version, from the `kjv` package. King James wording and modern wording both have to be accepted.
- Never give a bare well-known name as another spelling of something else.
- Use only Bible books shared by Protestants and Catholics, avoid disputed doctrine, and never draw Jesus.
- Nothing typed may reach the big screen unless it matched a real answer or the leader allowed it.

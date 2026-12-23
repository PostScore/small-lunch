# Small Lunch

**The Bible game that feeds 5,000.** One boy's lunch, five loaves and two fish, is all you have. Answer Bible questions to feed the crowd. The rarer your answer, the more people it feeds.

![The big screen in church mode: the question "Name a sound mentioned in the Bible" over a hillside of people, with answers such as Trumpet, Singing and Sneezing](docs/images/question.webp)

It is free, with no ads, no accounts and no tracking. Play it by yourself every day, or put it on the big screen and let a whole church play together.

## Get it

**Play it now in your browser:** [the daily game](https://postscore.github.io/small-lunch/) or [church mode](https://postscore.github.io/small-lunch/church.html). There is nothing to install.

To use it without the internet, or to let phones join in church mode, download it:

**On Windows:** download **Small-Lunch.exe** from the [latest release](https://github.com/PostScore/small-lunch/releases/latest) and open it. Nothing to install. Windows will probably warn that it comes from an unknown publisher, because the file is not signed. Choose **More info**, then **Run anyway**.

**On anything else:** choose the green **Code** button above, then **Download ZIP**. Unzip it and open `index.html` for the daily game or `church.html` for church mode. Neither needs the internet.

## The daily game

![The start screen beside the hillside](docs/images/start.webp)

- Seven questions a day, the same seven for everyone
- Suggestions as you type, so you never lose to the spelling of Nebuchadnezzar
- The King James verse after every answer
- A bonus round for the twelve baskets left over, past days, and practice by theme

## Church mode

Made to open a service, youth night or small group in 3, 5 or 10 minutes.

- **No phones needed.** People call out answers and one person types them.
- **Nobody is put on the spot.** There are no names and no rankings, and wrong answers never reach the big screen.
- **Match it to the sermon** by theme or by Bible passage, such as "Luke 15".
- **It always ends well.** The room sees how many it brought enough for. Then comes John 6:11, and the whole hillside is fed.

![The leader's page, with what to say, the answers so far and a preview of the big screen](docs/images/leader.webp)

1. Open church mode and choose how long you have.
2. Press **Open the big screen** and drag that window to the projector.
3. Type the answers people call out. A slide clicker moves things on.

![The end of a session: everyone on the hillside fed and twelve full baskets](docs/images/ending.webp)

**Phones, if you want them.** The web version can't connect phones, but the Windows app can. In the app, choose **Phones too**. People on the same Wi-Fi scan a code and join without giving a name. If phones cannot connect, the computer's firewall or a guest Wi-Fi network is usually the reason. On a Mac or Linux, install [Node.js](https://nodejs.org) 24 or newer and run `npm run church` in the game's folder.

## Good to know

- There are 364 questions and about 19,000 accepted answers. They were checked against the Bible text, but **no pastor or Bible teacher has reviewed them yet**.
- Very open questions can still turn down a right answer. In church mode, the leader can choose **Count it anyway**. Please [tell us what was missing](https://github.com/PostScore/small-lunch/issues/new/choose).
- It is new. It has been tested on a computer, but not yet in a real service, so try it on your projector first.
- Your progress stays in your own browser. The web version is hosted by GitHub, which records visitors' internet addresses for security. The game itself collects nothing.
- The donate button opens the website of Union Rescue Mission. This project is not connected with them and never handles money. To point it somewhere else, edit `config.js`.

## For developers

Plain HTML, CSS and JavaScript with no build step. Node.js 24 is needed only for the tools.

```
npm install
npm start          # http://localhost:5195
npm test
npm run exe        # builds the Windows app (on Windows)
```

[docs/DESIGN.md](docs/DESIGN.md) explains how it fits together. The questions are in `questions.js` to `questions-10.js`, one answer to a line:

```
Name | how rare, 1 to 5 | a verse that shows it is right | other spellings
```

After changing questions, run `npm test`, `node tools/check-refs.mjs` and `node tools/build-verses.mjs`.

## License and credits

The code and questions are free to use, change and share under the [MIT license](LICENSE).

- Bible text: King James Version (1769). It is in the public domain in most of the world. In the United Kingdom, printing it is subject to Crown rights.
- Fonts: [Young Serif](fonts/young-serif-LICENSE.txt) and [Figtree](fonts/figtree-LICENSE.txt), under the SIL Open Font License.
- QR codes: [qrcode-generator](vendor/qrcode-LICENSE.txt), MIT.

Inspired by the daily rare-answer game Krillion, and not connected with it. Built with help from Claude.

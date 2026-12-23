// The start screen, and everything the daily game does when the page opens.
(() => {
  const G = globalThis.LF, D = globalThis.LF_DAILY, S = globalThis.LF_SHELL;
  const { panel, store, screens, hillside, show } = S;
  let round = null;

  const way = (icon, name, about = "") => `${S.icon(icon)}<span>${name}${about ? `<small>${about}</small>` : ""}</span>`;
  // Two more ways to play side by side, then the whole-room game, then the player's own things.
  const ways = () => `
    <ul class="ways">
      <li><button data-go="past">${way("past", "Past days", "Play any earlier day")}</button></li>
      <li><button data-go="practice">${way("practice", "Practice a theme", "Endless questions, no clock")}</button></li>
      <li class="wide"><a class="church" href="church.html"><img src="church-crowd.webp" alt="" width="600" height="264"><span>Church mode<small>Open a service by feeding the 5,000 together on the big screen</small></span></a></li>
      <li class="wide"><button data-go="table">${way("table", "Your table", "The people you've fed and the names you've found")}</button></li>
      <li><button class="small" data-go="how">${way("how", "How to play")}</button></li>
      <li><button class="small" data-go="settings">${way("settings", "Settings")}</button></li>
    </ul>`;

  screens.home = (_data, { still = false } = {}) => {
    round = S.todayRound();
    const { results, left } = round;
    const sum = G.summary(results), fresh = !store.get("days") && !results.length;
    const { seconds } = S.settings();
    let words, button;
    if (results.length >= 7) {
      words = `<p class="lead">${sum.fed ? `You fed <strong>${G.people(sum.fed)}</strong> today with ${G.haul(sum)}.` : "Today's seven are done."}</p><p id="until" data-day="${round.day}">${S.untilLine()}</p>`;
      button = '<button data-go="results">See today\'s result</button>';
    } else if (results.length) {
      words = `<p class="lead">You're on question ${results.length + 1} of 7, with ${G.people(sum.fed)} fed so far.</p>`;
      button = '<button data-go="play">Keep going</button>';
    } else {
      words = fresh ? `<p>One boy's lunch is all you have: five loaves and two fish, for 5,000 hungry people. Answer seven Bible questions to feed them.</p>
        <p><strong>The rarer your answer, the more people it feeds.</strong> Name an apostle: Peter feeds a few, but someone hardly anyone remembers feeds hundreds.</p>`
        : `<p class="lead">${S.longDate(round.day)}. Seven new questions and 5,000 hungry people.</p>`;
      button = '<button data-go="play">Start today\'s seven</button>';
    }
    show(`
      <h1 class="name">Small Lunch</h1>
      <p class="tagline">The Bible game that feeds 5,000</p>
      ${words}
      ${S.lunch(results)}
      <div class="steps start">${button}${results.length < 7 ? `<p class="quiet">${seconds ? `${seconds} seconds a question` : "No clock"}</p>` : ""}</div>
      ${S.notSaved()}
      <nav class="options" aria-label="More to do">${ways()}</nav>`, { still, home: false });
    hillside.feed(sum.fed, true);
    hillside.baskets(D.baskets(left));
  };
  panel.addEventListener("click", (e) => {
    const to = e.target.closest("[data-go]")?.dataset.go;
    if (to) S.go(to, to === "results" ? { mode: "today", day: round.day } : null);
  });

  // Midnight can pass while the page is open. The start screen moves on to the new day by itself; a game in progress
  // is left alone and still counts for the day it began.
  function keepTime() {
    if (document.hidden) return;
    const day = S.dayNow(), until = panel.querySelector("#until");
    if (panel.querySelector(".name") && round.day !== day) screens.home(null, { still: !panel.contains(document.activeElement) });
    else if (until && Number(until.dataset.day) === day) until.textContent = S.untilLine();
    else if (until && !until.firstElementChild) until.innerHTML = S.newSeven;
  }
  setInterval(keepTime, 20_000);
  document.addEventListener("visibilitychange", keepTime);

  S.carryOver();
  S.begin();
})();

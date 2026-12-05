/**
 * Games Hub View: Hosts all 4 interactive games with clean lifecycle teardown.
 */
import { mountBlitzGame } from "../games/blitzGame.js";
import { mountFormulaMatchGame, MATCH_POOL } from "../games/formulaMatchGame.js";
import { mountEulerPathGame } from "../games/eulerPathGame.js";
import { mountMstBuilderGame } from "../games/mstBuilderGame.js";
import { TOPICS } from "../data/topics.js";
import { icon } from "../icons.js";

const GAMES_META = [
  {
    id: "blitz",
    iconName: "bolt",
    title: "Tezkor Blitz (60 soniya)",
    topics: `1–${TOPICS.length}-mavzular`,
    desc: "60 soniya ichida maksimal ball to‘plang. Har 3 ta ketma-ket to‘g‘ri javob kombo ko‘paytirgichini (x4 gacha) oshiradi. Savollar dinamik generatsiya qilinadi.",
    stat: (r) => (r.blitzBestScore > 0 ? `Rekord: ${r.blitzBestScore} ball (seriya: ${r.blitzBestStreak})` : "Hali o‘ynalmagan")
  },
  {
    id: "match",
    iconName: "link",
    title: "Formula Ovchisi",
    topics: "Barcha formulalar",
    desc: `Har partiyada ${MATCH_POOL.length} talik bazadan 6 ta tasodifiy masala sharti va formulalar tanlanadi. Ularni eng qisqa vaqtda to‘g‘ri juftlang.`,
    stat: (r) => (r.matchBestTimeSec !== null ? `Eng tez natija: ${r.matchBestTimeSec} soniya` : "Hali o‘ynalmagan")
  },
  {
    id: "euler",
    iconName: "pen",
    title: "Eyler Chizig‘i (Qalamni uzma!)",
    topics: "8 va 10-mavzular",
    desc: "Interaktiv SVG graf ustida barcha qirralardan aynan bir martadan o‘ting. Konvert, Kapalak, Olmos va Oktaedr graflarini yeching.",
    stat: (r) => `Yechilgan bosqichlar: ${r.eulerLevelsCleared} / 5`
  },
  {
    id: "mst",
    iconName: "tree",
    title: "MST Quruvchi (Kruskal / Prim)",
    topics: "11-mavzu: Daraxtlar",
    desc: "Har safar yangi tarozili tarmoq generatsiya qilinadi. Sikl hosil qilmasdan barcha serverlarni eng arzon kabellar bilan bog‘lang!",
    stat: (r) => `Optimal MST topilgan: ${r.mstLevelsCleared} marta`
  }
];

export function mountGamesHubView(container, { initialGame, appState, onAnswer, onRecord, onToast }) {
  let activeCleanup = null;

  function teardownGame() {
    if (activeCleanup && typeof activeCleanup.destroy === "function") {
      activeCleanup.destroy();
    }
    activeCleanup = null;
  }

  function launchGame(gameId) {
    teardownGame();
    const shared = {
      appState,
      onAnswer,
      onRecord,
      onToast,
      onBack: () => {
        teardownGame();
        renderHub();
      }
    };

    if (gameId === "blitz") activeCleanup = mountBlitzGame(container, shared);
    else if (gameId === "match") activeCleanup = mountFormulaMatchGame(container, shared);
    else if (gameId === "euler") activeCleanup = mountEulerPathGame(container, shared);
    else if (gameId === "mst") activeCleanup = mountMstBuilderGame(container, shared);
    else renderHub();
  }

  function renderHub() {
    const rec = appState.gameRecords;
    container.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">O‘yinlar markazi</h1>
          <p class="page-subtitle">
            Kombinatorika formulalari, Eyler zanjirlari va Minimal Ostov Daraxtini interaktiv o‘yinlar orqali mustahkamlang.
          </p>
        </div>
      </header>

      <div class="games-grid">
        ${GAMES_META.map((g) => `
          <article class="game-card">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
              <div class="game-icon-wrap">${icon(g.iconName)}</div>
              <span class="tag">${g.topics}</span>
            </div>
            <div>
              <h2 style="font-size:1.12rem; font-weight:700; margin-bottom:6px;">${g.title}</h2>
              <p style="font-size:0.88rem; color:var(--ink-secondary); line-height:1.5;">${g.desc}</p>
            </div>
            <div style="margin-top:auto; display:flex; align-items:center; justify-content:space-between; gap:12px; padding-top:12px; border-top:1px solid var(--bg-subtle);">
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">${g.stat(rec)}</span>
              <button type="button" class="btn btn-primary" data-play="${g.id}">${icon("play")} O‘ynash</button>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-play]").forEach((btn) => {
      btn.addEventListener("click", () => launchGame(btn.dataset.play));
    });
  }

  if (initialGame) launchGame(initialGame);
  else renderHub();

  return {
    destroy() {
      teardownGame();
    }
  };
}

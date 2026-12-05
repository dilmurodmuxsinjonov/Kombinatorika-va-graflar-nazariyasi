/**
 * Home View: Asymmetric quick-start quiz configurator + dynamic topic mastery map.
 */
import { TOPICS } from "../data/topics.js";
import { GENERATORS_BY_TOPIC } from "../engine/generators.js";
import { STATIC_BANK } from "../data/staticBank.js";
import { icon } from "../icons.js";

export function renderHomeView(container, { appState, onStartQuiz, onOpenGame, onOpenNotes }) {
  const topicCount = TOPICS.length;
  const genCount = Object.values(GENERATORS_BY_TOPIC).reduce((acc, arr) => acc + arr.length, 0);
  const staticCount = STATIC_BANK.length;

  container.innerHTML = `
    <header class="page-header">
      <div>
        <h1 class="page-title">Kombinatorika va graflar nazariyasi</h1>
        <p class="page-subtitle">
          ${topicCount} ta ma’ruza asosida har safar yangi parametrlar bilan tuziladigan takrorlanmas testlar hamda interaktiv graf o‘yinlari.
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary" id="home-notes-btn">${icon("book")} Formulalar</button>
        <button type="button" class="btn btn-primary" id="home-quick-test">${icon("play")} 10 savollik tezkor test</button>
      </div>
    </header>

    <section class="split-hero" aria-label="Test sozlamalari va o‘yinlar">
      <div class="panel">
        <h2 class="panel-heading">Shaxsiy test generatsiya qilish</h2>
        <p style="font-size:0.88rem; color:var(--ink-secondary); margin-bottom:16px;">
          ${genCount} ta parametrik generator va ${staticCount} ta nazariy savollar bazasidan har safar yangi, takrorlanmaydigan test to‘plami tuziladi.
        </p>
        <form id="quiz-config-form" style="display:grid; gap:14px;">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
            <div class="field-group">
              <label class="field-label" for="cfg-topic">Mavzu tanlovi</label>
              <select class="select-control" id="cfg-topic">
                <option value="all">Barcha ${topicCount} ta mavzu (aralash)</option>
                <option value="comb">1–7-mavzular: Kombinatorika</option>
                <option value="graphs">8–${topicCount}-mavzular: Graflar, Daraxtlar va Algoritmlar</option>
                ${TOPICS.map((t) => `<option value="${t.id}">${t.id}-mavzu: ${t.shortTitle}</option>`).join("")}
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="cfg-count">Savollar soni</label>
              <select class="select-control" id="cfg-count">
                <option value="5">5 ta savol (qisqa)</option>
                <option value="10" selected>10 ta savol (standart)</option>
                <option value="${topicCount}">${topicCount} ta savol (har mavzu ×1)</option>
                <option value="${topicCount * 2}">${topicCount * 2} ta savol (barcha mavzu ×2)</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="cfg-diff">Qiyinlik darajasi</label>
              <select class="select-control" id="cfg-diff">
                <option value="all">Barcha darajalar</option>
                <option value="easy">Oson</option>
                <option value="medium">O‘rta</option>
                <option value="hard">Qiyin</option>
              </select>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding-top:4px;">
            <div class="segmented" role="radiogroup" aria-label="Test rejimi">
              <button type="button" class="seg-btn is-active" data-mode="practice">Mashq (izoh bilan)</button>
              <button type="button" class="seg-btn" data-mode="exam">Imtihon (taymerli)</button>
            </div>
            <button type="submit" class="btn btn-primary btn-lg">${icon("spark")} Testni boshlash</button>
          </div>
        </form>
      </div>

      <div class="panel" style="display:flex; flex-direction:column; justify-content:space-between; gap:16px;">
        <div>
          <h2 class="panel-heading">Interaktiv o‘yinlar</h2>
          <p style="font-size:0.86rem; color:var(--ink-secondary); margin-bottom:14px;">
            Formulalar, Eyler zanjiri va Kruskal algoritmini amalda o‘ynab mustahkamlang.
          </p>
          <div style="display:grid; gap:8px;">
            <button type="button" class="btn btn-secondary" style="justify-content:space-between;" data-launch-game="blitz">
              <span style="display:inline-flex; align-items:center; gap:8px;">${icon("bolt")} Tezkor Blitz (60s)</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">${appState.gameRecords.blitzBestScore ? `${appState.gameRecords.blitzBestScore} ball` : "Boshlash"}</span>
            </button>
            <button type="button" class="btn btn-secondary" style="justify-content:space-between;" data-launch-game="match">
              <span style="display:inline-flex; align-items:center; gap:8px;">${icon("link")} Formula Ovchisi</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">${appState.gameRecords.matchBestTimeSec !== null ? `${appState.gameRecords.matchBestTimeSec}s` : "Boshlash"}</span>
            </button>
            <button type="button" class="btn btn-secondary" style="justify-content:space-between;" data-launch-game="euler">
              <span style="display:inline-flex; align-items:center; gap:8px;">${icon("pen")} Eyler Chizig‘i (SVG)</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">${appState.gameRecords.eulerLevelsCleared}/5 bosqich</span>
            </button>
            <button type="button" class="btn btn-secondary" style="justify-content:space-between;" data-launch-game="mst">
              <span style="display:inline-flex; align-items:center; gap:8px;">${icon("tree")} MST Quruvchi (Kruskal)</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">${appState.gameRecords.mstLevelsCleared} yechilgan</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section aria-label="${topicCount} ta mavzu ro‘yxati">
      <div style="display:flex; align-items:baseline; justify-content:space-between; margin-bottom:14px;">
        <h2 style="font-size:1.15rem; font-weight:700; letter-spacing:-0.015em;">${topicCount} ta mavzu bo‘yicha mashq xaritasi</h2>
        <span class="mono" style="font-size:0.8rem; color:var(--ink-muted);">Har mavzuda dinamik generator + nazariy savollar</span>
      </div>

      <div class="topics-grid">
        ${TOPICS.map((t) => {
          const st = appState.topicStats[t.id] || { solved: 0, correct: 0 };
          const pct = st.solved > 0 ? Math.round((st.correct / st.solved) * 100) : null;
          return `
            <article class="topic-card">
              <div class="topic-card-top">
                <div style="display:flex; flex-direction:column; gap:4px;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="topic-num">${String(t.id).padStart(2, "0")}</span>
                    <h3 class="topic-title">${t.shortTitle}</h3>
                  </div>
                  <p class="topic-desc">${t.summary}</p>
                </div>
              </div>
              <div class="topic-footer">
                <span class="topic-mastery">
                  ${st.solved > 0 ? `Aniqlik: ${pct}% (${st.correct}/${st.solved})` : "Hali yechilmagan"}
                </span>
                <button type="button" class="btn btn-ghost" style="min-height:34px; padding:0 10px; font-size:0.84rem;" data-topic-drill="${t.id}">
                  Mashq qilish ${icon("arrowRight")}
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;

  let selectedMode = "practice";

  container.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMode = btn.dataset.mode;
      container.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  container.querySelector("#home-notes-btn").addEventListener("click", onOpenNotes);
  container.querySelector("#home-quick-test").addEventListener("click", () => {
    onStartQuiz({ topicIds: TOPICS.map((t) => t.id), count: 10, difficulty: "all", mode: "practice" });
  });

  container.querySelector("#quiz-config-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const rawTopic = container.querySelector("#cfg-topic").value;
    const count = Number(container.querySelector("#cfg-count").value);
    const difficulty = container.querySelector("#cfg-diff").value;
    let topicIds;
    if (rawTopic === "all") topicIds = TOPICS.map((t) => t.id);
    else if (rawTopic === "comb") topicIds = TOPICS.filter((t) => t.id <= 7).map((t) => t.id);
    else if (rawTopic === "graphs") topicIds = TOPICS.filter((t) => t.id >= 8).map((t) => t.id);
    else topicIds = [Number(rawTopic)];
    onStartQuiz({ topicIds, count, difficulty, mode: selectedMode });
  });

  container.querySelectorAll("[data-launch-game]").forEach((btn) => {
    btn.addEventListener("click", () => onOpenGame(btn.dataset.launchGame));
  });

  container.querySelectorAll("[data-topic-drill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.topicDrill);
      onStartQuiz({ topicIds: [id], count: 6, difficulty: "all", mode: "practice" });
    });
  });
}

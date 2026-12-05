/**
 * Statistics & Mastery View: Displays real localStorage telemetry (zero vanity metrics).
 */
import { TOPICS } from "../data/topics.js";
import { icon } from "../icons.js";

export function renderStatsView(container, { appState, onDrillTopic, onReset, onStartFirstTest }) {
  const accuracy = appState.totalSolved > 0
    ? Math.round((appState.totalCorrect / appState.totalSolved) * 100)
    : 0;

  // Find weakest practiced topic (if any)
  let weakest = null;
  for (const t of TOPICS) {
    const st = appState.topicStats[t.id] || { solved: 0, correct: 0 };
    if (st.solved > 0) {
      const rate = st.correct / st.solved;
      if (!weakest || rate < weakest.rate) {
        weakest = { topic: t, rate, solved: st.solved, correct: st.correct };
      }
    }
  }

  let confirmReset = false;

  function render() {
    container.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">Natijalar va o‘zlashtirish statistikasi</h1>
          <p class="page-subtitle">Barcha ma’lumotlar faqat sizning real yechimlaringiz asosida brauzeringizda saqlanadi.</p>
        </div>
        ${appState.totalSolved > 0 || appState.xp > 0 ? `
          <button type="button" class="btn btn-danger" id="stats-reset-btn">
            ${icon("trash")} ${confirmReset ? "Tasdiqlash: barchasini tozalash" : "Statistikani tozalash"}
          </button>
        ` : ""}
      </header>

      <div class="kpi-strip">
        <div class="kpi-tile">
          <span class="kpi-label">Yechilgan savollar</span>
          <span class="kpi-val">${appState.totalSolved}</span>
        </div>
        <div class="kpi-tile">
          <span class="kpi-label">Umumiy aniqlik</span>
          <span class="kpi-val">${accuracy}%</span>
        </div>
        <div class="kpi-tile">
          <span class="kpi-label">Yakunlangan testlar</span>
          <span class="kpi-val">${appState.testsCompleted}</span>
        </div>
        <div class="kpi-tile">
          <span class="kpi-label">Tajriba balli (XP)</span>
          <span class="kpi-val">${appState.xp}</span>
        </div>
      </div>

      ${appState.totalSolved === 0 ? `
        <div class="empty-state">
          <h2 class="panel-heading" style="margin-bottom:0;">Hali birorta ham savol yechilmagan</h2>
          <p>Birinchi 10 savollik testni yakunlang — shunda bu yerda har bir mavzu bo‘yicha aniq o‘zlashtirish jadvali va tavsiyalar paydo bo‘ladi.</p>
          <button type="button" class="btn btn-primary" id="stats-start-btn">${icon("play")} Birinchi testni boshlash</button>
        </div>
      ` : `
        ${weakest && weakest.rate < 0.85 ? `
          <div class="panel" style="margin-bottom:20px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; border-color:var(--warn-border); background:var(--warn-soft);">
            <div>
              <div style="font-size:0.84rem; font-weight:700; color:var(--warn);">Tavsiya etilgan mashq mavzusi</div>
              <div style="font-size:0.96rem; font-weight:600; color:var(--ink-primary);">
                ${weakest.topic.id}-mavzu: ${weakest.topic.title} — joriy aniqlik ${Math.round(weakest.rate * 100)}% (${weakest.correct}/${weakest.solved})
              </div>
            </div>
            <button type="button" class="btn btn-primary" id="drill-weakest">${icon("spark")} Shu mavzuni mustahkamlash</button>
          </div>
        ` : ""}

        <h2 class="panel-heading">${TOPICS.length} ta mavzu kesimida natijalar</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Mavzu nomi</th>
                <th>Yechilgan</th>
                <th>To‘g‘ri</th>
                <th>Aniqlik</th>
                <th>Amal</th>
              </tr>
            </thead>
            <tbody>
              ${TOPICS.map((t) => {
                const st = appState.topicStats[t.id] || { solved: 0, correct: 0 };
                const p = st.solved > 0 ? Math.round((st.correct / st.solved) * 100) : null;
                return `
                  <tr>
                    <td class="mono">${String(t.id).padStart(2, "0")}</td>
                    <td><strong>${t.shortTitle}</strong></td>
                    <td class="mono">${st.solved}</td>
                    <td class="mono">${st.correct}</td>
                    <td class="mono">${p !== null ? `${p}%` : "—"}</td>
                    <td>
                      <button type="button" class="btn btn-ghost" style="min-height:32px; padding:0 10px; font-size:0.82rem;" data-stat-drill="${t.id}">
                        Mashq ${icon("arrowRight")}
                      </button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `}
    `;

    const resetBtn = container.querySelector("#stats-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!confirmReset) {
          confirmReset = true;
          render();
        } else {
          onReset();
        }
      });
    }

    const startBtn = container.querySelector("#stats-start-btn");
    if (startBtn) startBtn.addEventListener("click", onStartFirstTest);

    const weakBtn = container.querySelector("#drill-weakest");
    if (weakBtn && weakest) {
      weakBtn.addEventListener("click", () => onDrillTopic(weakest.topic.id));
    }

    container.querySelectorAll("[data-stat-drill]").forEach((btn) => {
      btn.addEventListener("click", () => onDrillTopic(Number(btn.dataset.statDrill)));
    });
  }

  render();
}

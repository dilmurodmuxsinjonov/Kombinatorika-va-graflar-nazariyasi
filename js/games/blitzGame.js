/**
 * Game 1: Tezkor Blitz — 60-second timed combinatorics & graph duel.
 * Features combo multipliers, 3 lives, non-repeating procedural questions,
 * keyboard shortcuts (1-4), and clean timer teardown.
 */
import { generateUniqueQuestion } from "../engine/questionFactory.js";
import { getTopicById } from "../data/topics.js";
import { icon } from "../icons.js";

const DURATION_SEC = 60;
const MAX_LIVES = 3;

export function mountBlitzGame(container, { appState, onAnswer, onRecord, onBack, onToast }) {
  let timeLeft = DURATION_SEC;
  let lives = MAX_LIVES;
  let score = 0;
  let streak = 0;
  let bestRunStreak = 0;
  let solvedCount = 0;
  let locked = false;
  let finished = false;
  let timerId = null;
  let nextTimeoutId = null;
  const sessionSeen = new Set();
  const recentSeen = new Set(appState.recentSignatures || []);
  let currentQ = null;

  function loadNextQuestion() {
    currentQ = generateUniqueQuestion({
      sessionSeen,
      recentSeen,
      preferProcedural: 0.78
    });
    locked = false;
    render();
  }

  function finishGame() {
    if (finished) return;
    finished = true;
    clearInterval(timerId);
    clearTimeout(nextTimeoutId);
    const prevBest = appState.gameRecords.blitzBestScore || 0;
    const prevStreak = appState.gameRecords.blitzBestStreak || 0;
    onRecord(
      {
        blitzBestScore: Math.max(prevBest, score),
        blitzBestStreak: Math.max(prevStreak, bestRunStreak)
      },
      Math.min(60, Math.floor(score / 5))
    );
    renderSummary();
  }

  function handleSelect(idx) {
    if (locked || finished || !currentQ) return;
    locked = true;
    const isCorrect = idx === currentQ.correctIndex;
    solvedCount += 1;

    if (isCorrect) {
      streak += 1;
      bestRunStreak = Math.max(bestRunStreak, streak);
      const mult = Math.min(4, 1 + Math.floor((streak - 1) / 3));
      score += 10 * mult;
    } else {
      streak = 0;
      lives -= 1;
    }

    onAnswer({
      topicId: currentQ.topicId,
      isCorrect,
      signature: currentQ.signature,
      xpGain: isCorrect ? 8 : 0
    });

    // Highlight selected & correct buttons inline
    const buttons = container.querySelectorAll(".option-btn");
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === currentQ.correctIndex) btn.classList.add("is-correct");
      else if (i === idx && !isCorrect) btn.classList.add("is-wrong");
    });

    const feedback = container.querySelector("#blitz-feedback");
    if (feedback) {
      feedback.hidden = false;
      feedback.className = `explanation-box ${isCorrect ? "is-ok" : "is-err"}`;
      feedback.innerHTML = `
        <div class="explanation-title">${isCorrect ? "To‘g‘ri! +" + (10 * Math.min(4, 1 + Math.floor((streak - 1) / 3))) + " ball" : "Noto‘g‘ri (−1 jon)"}</div>
        <div class="explanation-body">${currentQ.explanation}</div>
      `;
    }

    updateHudValues();

    if (lives <= 0) {
      nextTimeoutId = setTimeout(finishGame, 1100);
    } else {
      nextTimeoutId = setTimeout(loadNextQuestion, isCorrect ? 700 : 1450);
    }
  }

  function updateHudValues() {
    const tEl = container.querySelector("#blitz-time");
    const sEl = container.querySelector("#blitz-score");
    const stEl = container.querySelector("#blitz-streak");
    const hEl = container.querySelector("#blitz-hearts");
    if (tEl) tEl.textContent = `${timeLeft}s`;
    if (sEl) sEl.textContent = String(score);
    if (stEl) stEl.textContent = `x${Math.min(4, 1 + Math.floor(streak / 3))} (${streak})`;
    if (hEl) {
      hEl.innerHTML = Array.from({ length: MAX_LIVES }, (_, i) =>
        `<span class="${i < lives ? "heart-active" : "heart-lost"}">${icon("heart")}</span>`
      ).join("");
    }
  }

  function render() {
    const topic = getTopicById(currentQ.topicId);
    const keys = ["A", "B", "C", "D"];
    container.innerHTML = `
      <div class="quiz-stage">
        <div class="game-hud">
          <button type="button" class="btn btn-ghost" id="blitz-exit">${icon("arrowLeft")} O‘yinlarga qaytish</button>
          <div class="hud-metrics">
            <div class="hud-stat">
              <span class="hud-label">Vaqt</span>
              <span class="hud-value" id="blitz-time">${timeLeft}s</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Ball</span>
              <span class="hud-value" id="blitz-score">${score}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Kombo</span>
              <span class="hud-value" id="blitz-streak">x${Math.min(4, 1 + Math.floor(streak / 3))} (${streak})</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Jon</span>
              <div class="hearts-row" id="blitz-hearts">
                ${Array.from({ length: MAX_LIVES }, (_, i) => `<span class="${i < lives ? "heart-active" : "heart-lost"}">${icon("heart")}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <article class="question-card">
          <div class="question-meta">
            <span class="tag tag-accent">${topic.id}-mavzu: ${topic.shortTitle}</span>
            <span class="tag mono">Klaviatura: 1–4</span>
          </div>
          <h2 class="question-prompt">${currentQ.prompt}</h2>
          ${currentQ.visualHtml ? `<div class="question-visual">${currentQ.visualHtml}</div>` : ""}
          <div class="options-grid">
            ${currentQ.options.map((opt, i) => `
              <button type="button" class="option-btn" data-opt="${i}">
                <span class="option-key">${keys[i]}</span>
                <span>${opt}</span>
              </button>
            `).join("")}
          </div>
          <div id="blitz-feedback" hidden></div>
        </article>
      </div>
    `;

    container.querySelector("#blitz-exit").addEventListener("click", onBack);
    container.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSelect(Number(btn.dataset.opt)));
    });
  }

  function renderSummary() {
    container.innerHTML = `
      <div class="quiz-stage">
        <div class="panel">
          <div class="question-meta">
            <span class="tag tag-accent">Tezkor Blitz yakunlandi</span>
            <span class="tag mono">Rekord: ${Math.max(appState.gameRecords.blitzBestScore || 0, score)} ball</span>
          </div>
          <h2 class="page-title" style="margin-bottom: 12px;">Natijangiz: <span class="mono">${score}</span> ball</h2>
          <p class="page-subtitle" style="margin-bottom: 20px;">
            ${lives <= 0 ? "3 ta jon tugadi — xatolar ustida ishlab qayta urinib ko‘ring." : "60 soniya yakunlandi! Ajoyib tezlik va diqqat."}
          </p>
          <div class="kpi-strip" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
            <div class="kpi-tile"><span class="kpi-label">Yakuniy ball</span><span class="kpi-val">${score}</span></div>
            <div class="kpi-tile"><span class="kpi-label">Eng uzun seriya</span><span class="kpi-val">${bestRunStreak}</span></div>
            <div class="kpi-tile"><span class="kpi-label">Yechilgan savollar</span><span class="kpi-val">${solvedCount}</span></div>
          </div>
          <div class="quiz-actions">
            <button type="button" class="btn btn-secondary" id="blitz-back">${icon("arrowLeft")} O‘yinlar markazi</button>
            <button type="button" class="btn btn-primary" id="blitz-restart">${icon("refresh")} Yangi o‘yin boshlash</button>
          </div>
        </div>
      </div>
    `;
    container.querySelector("#blitz-back").addEventListener("click", onBack);
    container.querySelector("#blitz-restart").addEventListener("click", () => {
      onToast("Yangi Blitz partiyasi boshlandi");
      restart();
    });
  }

  function onKeyDown(e) {
    if (finished || locked) return;
    if (["1", "2", "3", "4"].includes(e.key)) {
      handleSelect(Number(e.key) - 1);
    }
  }

  function restart() {
    clearInterval(timerId);
    clearTimeout(nextTimeoutId);
    timeLeft = DURATION_SEC;
    lives = MAX_LIVES;
    score = 0;
    streak = 0;
    bestRunStreak = 0;
    solvedCount = 0;
    finished = false;
    loadNextQuestion();
    timerId = setInterval(() => {
      timeLeft -= 1;
      updateHudValues();
      if (timeLeft <= 0) finishGame();
    }, 1000);
  }

  window.addEventListener("keydown", onKeyDown);
  restart();

  return {
    destroy() {
      clearInterval(timerId);
      clearTimeout(nextTimeoutId);
      window.removeEventListener("keydown", onKeyDown);
    }
  };
}

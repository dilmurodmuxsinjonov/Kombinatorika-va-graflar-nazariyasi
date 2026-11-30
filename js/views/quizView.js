/**
 * Quiz View: Supports Practice Mode (instant step-by-step mathematical explanation)
 * and Timed Exam Mode, with keyboard navigation (1-4, Enter) and diagnostic review.
 */
import { buildQuizSet } from "../engine/questionFactory.js";
import { TOPICS, getTopicById } from "../data/topics.js";
import { icon } from "../icons.js";

const DIFF_LABELS = { easy: "Oson", medium: "O‘rta", hard: "Qiyin" };

export function mountQuizView(container, { config, appState, onAnswer, onComplete, onExit, onToast }) {
  const activeConfig = config || {
    topicIds: TOPICS.map((t) => t.id),
    count: 10,
    difficulty: "all",
    mode: "practice"
  };

  let questions = [];
  let index = 0;
  let answers = [];
  let finished = false;
  let elapsedSec = 0;
  let timerId = null;

  function initSession() {
    clearInterval(timerId);
    questions = buildQuizSet({
      topicIds: activeConfig.topicIds,
      count: activeConfig.count,
      difficulty: activeConfig.difficulty,
      recentSignatures: appState.recentSignatures || []
    });
    index = 0;
    answers = new Array(questions.length).fill(null);
    finished = false;
    elapsedSec = 0;

    timerId = setInterval(() => {
      elapsedSec += 1;
      const tEl = container.querySelector("#quiz-timer");
      if (tEl) tEl.textContent = formatTime(elapsedSec);
    }, 1000);

    renderQuestion();
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function handleOption(optIdx) {
    if (finished) return;
    if (answers[index] !== null && activeConfig.mode === "practice") return;

    const q = questions[index];
    const isCorrect = optIdx === q.correctIndex;
    const isFirstAttempt = answers[index] === null;
    answers[index] = optIdx;

    if (isFirstAttempt) {
      onAnswer({
        topicId: q.topicId,
        isCorrect,
        signature: q.signature,
        xpGain: isCorrect ? 10 : 0
      });
    }

    if (activeConfig.mode === "exam") {
      if (index < questions.length - 1) {
        index += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    } else {
      renderQuestion();
    }
  }

  function finishQuiz() {
    if (finished) return;
    finished = true;
    clearInterval(timerId);
    const correctCount = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
    onComplete(correctCount >= Math.ceil(questions.length * 0.7) ? 30 : 15);
    renderResults();
  }

  function renderQuestion() {
    const q = questions[index];
    const topic = getTopicById(q.topicId);
    const chosen = answers[index];
    const answered = chosen !== null;
    const isCorrect = answered && chosen === q.correctIndex;
    const pct = Math.round(((index + (answered ? 1 : 0)) / questions.length) * 100);
    const keys = ["A", "B", "C", "D"];

    container.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <button type="button" class="btn btn-ghost" id="quiz-exit">${icon("arrowLeft")} Bosh sahifa</button>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="tag">${activeConfig.mode === "exam" ? "Imtihon rejimi" : "Mashq rejimi"}</span>
            <span class="tag mono" id="quiz-timer">${formatTime(elapsedSec)}</span>
            <span class="tag tag-accent mono">${index + 1} / ${questions.length}</span>
          </div>
        </div>

        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <article class="question-card">
          <div class="question-meta">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <span class="tag tag-accent">${topic.id}-mavzu: ${topic.shortTitle}</span>
              <span class="tag">${DIFF_LABELS[q.difficulty] || "Standart"}</span>
            </div>
            <span class="tag mono">${q.type === "procedural" ? "Dinamik generator" : "Nazariy baza"}</span>
          </div>

          <h2 class="question-prompt">${q.prompt}</h2>
          ${q.visualHtml ? `<div class="question-visual">${q.visualHtml}</div>` : ""}

          <div class="options-grid">
            ${q.options.map((opt, i) => {
              let cls = "";
              if (answered && activeConfig.mode === "practice") {
                if (i === q.correctIndex) cls = "is-correct";
                else if (i === chosen && !isCorrect) cls = "is-wrong";
              }
              return `
                <button type="button" class="option-btn ${cls}" data-opt="${i}" ${answered && activeConfig.mode === "practice" ? "disabled" : ""}>
                  <span class="option-key">${keys[i]}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${answered && activeConfig.mode === "practice" ? `
            <div class="explanation-box ${isCorrect ? "is-ok" : "is-err"}">
              <div class="explanation-title">${isCorrect ? "To‘g‘ri javob!" : "Noto‘g‘ri javob"}</div>
              <div class="explanation-body">${q.explanation}</div>
            </div>
          ` : ""}

          <div class="quiz-actions">
            <span style="font-size:0.8rem; color:var(--ink-muted);" class="mono">Klaviatura: 1–4 tanlash • Enter keyingisi</span>
            ${answered && activeConfig.mode === "practice" ? `
              <button type="button" class="btn btn-primary" id="quiz-next">
                ${index < questions.length - 1 ? `Keyingi savol ${icon("arrowRight")}` : `Natijani ko‘rish ${icon("check")}`}
              </button>
            ` : `
              <button type="button" class="btn btn-secondary" id="quiz-skip">
                ${index < questions.length - 1 ? "O‘tkazib yuborish" : "Yakunlash"}
              </button>
            `}
          </div>
        </article>
      </div>
    `;

    container.querySelector("#quiz-exit").addEventListener("click", onExit);
    container.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => handleOption(Number(btn.dataset.opt)));
    });

    const nextBtn = container.querySelector("#quiz-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (index < questions.length - 1) {
          index += 1;
          renderQuestion();
        } else {
          finishQuiz();
        }
      });
    }

    const skipBtn = container.querySelector("#quiz-skip");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        if (index < questions.length - 1) {
          index += 1;
          renderQuestion();
        } else {
          finishQuiz();
        }
      });
    }
  }

  function renderResults() {
    const correctCount = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
    const pct = Math.round((correctCount / questions.length) * 100);

    container.innerHTML = `
      <div class="quiz-stage">
        <div class="panel" style="margin-bottom:20px;">
          <div class="question-meta">
            <span class="tag ${pct >= 70 ? "tag-ok" : "tag-warn"}">Test yakunlandi</span>
            <span class="tag mono">Vaqt: ${formatTime(elapsedSec)}</span>
          </div>
          <h1 class="page-title" style="margin-bottom:8px;">Natija: <span class="mono">${correctCount} / ${questions.length} (${pct}%)</span></h1>
          <p class="page-subtitle" style="margin-bottom:18px;">
            ${pct >= 85 ? "A’lo daraja! Mavzularni mukammal o‘zlashtirgansiz."
              : pct >= 60 ? "Yaxshi natija! Quyidagi xato savollar izohini ko‘rib chiqing."
              : "Formulalar bo‘limini bir ko‘rib chiqib, yangi savollar bilan qayta mashq qiling."}
          </p>
          <div class="quiz-actions" style="margin-top:0;">
            <button type="button" class="btn btn-secondary" id="res-home">${icon("arrowLeft")} Bosh sahifa</button>
            <button type="button" class="btn btn-primary" id="res-retry">${icon("refresh")} Yangi savollar bilan qayta</button>
          </div>
        </div>

        <h2 class="panel-heading" style="margin-bottom:12px;">Barcha savollar tahlili va yechimlari</h2>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${questions.map((q, i) => {
            const ok = answers[i] === q.correctIndex;
            const userAns = answers[i] !== null ? q.options[answers[i]] : "Belgilanmagan";
            const t = getTopicById(q.topicId);
            return `
              <details class="note-card" ${!ok ? "open" : ""}>
                <summary class="note-summary">
                  <span style="display:flex; align-items:center; gap:10px; font-size:0.92rem;">
                    <span class="tag ${ok ? "tag-ok" : "tag-warn"} mono">${i + 1}</span>
                    <span>${q.prompt}</span>
                  </span>
                  <span class="tag">${t.id}-mavzu</span>
                </summary>
                <div class="note-body">
                  <div style="font-size:0.88rem;">
                    <strong>Sizning javobingiz:</strong> ${userAns}<br/>
                    <strong>To‘g‘ri javob:</strong> <span style="color:var(--ok); font-weight:700;">${q.options[q.correctIndex]}</span>
                  </div>
                  <div class="formula-pill">${q.explanation}</div>
                </div>
              </details>
            `;
          }).join("")}
        </div>
      </div>
    `;

    container.querySelector("#res-home").addEventListener("click", onExit);
    container.querySelector("#res-retry").addEventListener("click", () => {
      onToast("Yangi takrorlanmas savollar to‘plami generatsiya qilindi");
      initSession();
    });
  }

  function onKeyDown(e) {
    if (finished) return;
    if (["1", "2", "3", "4"].includes(e.key)) {
      handleOption(Number(e.key) - 1);
    } else if (e.key === "Enter" && answers[index] !== null && activeConfig.mode === "practice") {
      if (index < questions.length - 1) {
        index += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }
  }

  window.addEventListener("keydown", onKeyDown);
  initSession();

  return {
    destroy() {
      clearInterval(timerId);
      window.removeEventListener("keydown", onKeyDown);
    }
  };
}

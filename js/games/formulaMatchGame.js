/**
 * Game 2: Formula Ovchisi — Timed Matching Game.
 * Dynamically samples 6 distinct scenario-to-formula pairs from a 24-pair bank
 * spanning all 15 topics so every round presents a fresh matching board.
 */
import { sampleUnique, shuffle } from "../engine/mathUtils.js";
import { icon } from "../icons.js";

export const MATCH_POOL = [
  { id: "m1", topic: "1-mavzu", scenario: "Ikkala to‘plamga ham tegishli umumiy elementlar", formula: "A ∩ B" },
  { id: "m2", topic: "1-mavzu", scenario: "Ikki to‘plam birlashmasi elementlari soni", formula: "|A| + |B| − |A ∩ B|" },
  { id: "m3", topic: "2-mavzu", scenario: "“A YOKI B” mustaqil tanlov usullari soni", formula: "m + n" },
  { id: "m4", topic: "2-mavzu", scenario: "“A VA B” ketma-ket kombo tanlov usullari", formula: "m · n  (|A × B|)" },
  { id: "m5", topic: "3-mavzu", scenario: "n ta elementning barchasini qatorga terish", formula: "Pₙ = n!" },
  { id: "m6", topic: "3-mavzu", scenario: "n tadan k tasini TARTIB MUHIM qilib tanlash", formula: "Aₙᵏ = n! / (n − k)!" },
  { id: "m7", topic: "3-mavzu", scenario: "n tadan k tasini TARTIB MUHIM EMAS qilib tanlash", formula: "Cₙᵏ = n! / (k!(n − k)!)" },
  { id: "m8", topic: "4-mavzu", scenario: "Takrorlanishga ruxsat etilgan k xonali parol", formula: "Āₙᵏ = nᵏ" },
  { id: "m9", topic: "4-mavzu", scenario: "Bir xil harfli so‘z anagrammalari soni", formula: "P̄ₙ = n! / (n₁! · n₂! · ...)" },
  { id: "m10", topic: "4-mavzu", scenario: "k ta bir xil litsenziyani n bo‘limga taqsimlash", formula: "C̄ₙᵏ = Cₙ₊ₖ₋₁ᵏ" },
  { id: "m11", topic: "5-mavzu", scenario: "Paskal uchburchagi qatori elementlari yig‘indisi", formula: "Σ Cₙᵏ = 2ⁿ" },
  { id: "m12", topic: "5-mavzu", scenario: "(0,0) dan (m,n) ga panjara eng qisqa yo‘llari", formula: "Cₘ₊ₙⁿ" },
  { id: "m13", topic: "7-mavzu", scenario: "Fibonachchi ketma-ketligi hosil qiluvchi funksiyasi", formula: "F(x) = x / (1 − x − x²)" },
  { id: "m14", topic: "8-mavzu", scenario: "Qo‘l berib ko‘rishish lemmasi (barcha darajalar)", formula: "Σ deg(v) = 2|E|" },
  { id: "m15", topic: "9-mavzu", scenario: "Bog‘lamli planar graf uchun Eyler formulasi", formula: "|V| − |E| + |F| = 2" },
  { id: "m16", topic: "10-mavzu", scenario: "Graflarni biriktirish (G₁ + G₂) qirralar soni", formula: "|E₁| + |E₂| + |V₁|·|V₂|" },
  { id: "m17", topic: "11-mavzu", scenario: "n ta raqamlangan tugun ustidagi daraxtlar (Keli)", formula: "Tₙ = nⁿ⁻²" },
  { id: "m18", topic: "11-mavzu", scenario: "Grafni ostov daraxtga keltirish uchun xordalar soni", formula: "ν(G) = |E| − |V| + 1" },
  { id: "m19", topic: "12-mavzu", scenario: "Graf diametri va radiusi orasidagi universal chegara", formula: "rad(G) ≤ diam(G) ≤ 2·rad(G)" },
  { id: "m20", topic: "12-mavzu", scenario: "Bog‘lanishli graf DFS o‘rmonidagi teskari qirralar soni", formula: "m − n + 1" },
  { id: "m21", topic: "13-mavzu", scenario: "BFS sathlarida qo‘shni uchlar masofa farqi", formula: "|d(s, u) − d(s, v)| ≤ 1" },
  { id: "m22", topic: "13-mavzu", scenario: "Vaznsiz grafda BFS bir sathida qirra yo‘qligi sharti", formula: "Ikki bo‘lakli (toq siklsiz)" },
  { id: "m23", topic: "14-mavzu", scenario: "Deykstra algoritmi (Binar uyum) vaqt murakkabligi", formula: "O((V + E) log V)   [w ≥ 0]" },
  { id: "m24", topic: "15-mavzu", scenario: "Digrafda kirish va chiqish darajalari lemmasi", formula: "Σ deg⁺(v) = Σ deg⁻(v) = |A|" },
];

export function mountFormulaMatchGame(container, { appState, onRecord, onBack, onToast }) {
  let pairs = [];
  let leftItems = [];
  let rightItems = [];
  let selectedLeft = null;
  let selectedRight = null;
  let matchedIds = new Set();
  let mistakes = 0;
  let elapsedSec = 0;
  let timerId = null;
  let mismatchTimeout = null;
  let errorPair = null;

  function startRound() {
    clearInterval(timerId);
    clearTimeout(mismatchTimeout);
    pairs = sampleUnique(MATCH_POOL, 6);
    leftItems = shuffle(pairs);
    rightItems = shuffle(pairs);
    selectedLeft = null;
    selectedRight = null;
    matchedIds = new Set();
    mistakes = 0;
    elapsedSec = 0;
    errorPair = null;

    timerId = setInterval(() => {
      elapsedSec += 1;
      const el = container.querySelector("#match-time");
      if (el) el.textContent = `${elapsedSec}s`;
    }, 1000);

    render();
  }

  function tryEvaluate() {
    if (!selectedLeft || !selectedRight) return;
    if (selectedLeft === selectedRight) {
      matchedIds.add(selectedLeft);
      selectedLeft = null;
      selectedRight = null;
      if (matchedIds.size === pairs.length) {
        clearInterval(timerId);
        const prevBest = appState.gameRecords.matchBestTimeSec;
        const nextBest = prevBest === null ? elapsedSec : Math.min(prevBest, elapsedSec);
        onRecord({ matchBestTimeSec: nextBest }, Math.max(15, 45 - mistakes * 5));
        onToast(`Barcha 6 juftlik ${elapsedSec} soniyada topildi!`);
      }
      render();
    } else {
      mistakes += 1;
      errorPair = { left: selectedLeft, right: selectedRight };
      selectedLeft = null;
      selectedRight = null;
      render();
      clearTimeout(mismatchTimeout);
      mismatchTimeout = setTimeout(() => {
        errorPair = null;
        render();
      }, 550);
    }
  }

  function render() {
    const done = matchedIds.size === pairs.length;
    const best = appState.gameRecords.matchBestTimeSec;

    container.innerHTML = `
      <div class="quiz-stage" style="max-width: 920px;">
        <div class="game-hud">
          <button type="button" class="btn btn-ghost" id="match-exit">${icon("arrowLeft")} O‘yinlarga qaytish</button>
          <div class="hud-metrics">
            <div class="hud-stat">
              <span class="hud-label">Vaqt</span>
              <span class="hud-value" id="match-time">${elapsedSec}s</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Topilgan</span>
              <span class="hud-value">${matchedIds.size} / ${pairs.length}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Xatolar</span>
              <span class="hud-value">${mistakes}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Eng tez</span>
              <span class="hud-value">${best !== null ? `${best}s` : "—"}</span>
            </div>
          </div>
          <button type="button" class="btn btn-secondary" id="match-new">${icon("refresh")} Yangi partiya</button>
        </div>

        ${done ? `
          <div class="panel" style="margin-bottom: 16px; border-color: var(--ok-border); background: var(--ok-soft);">
            <h2 class="panel-heading" style="color: var(--ok);">Ajoyib! Barcha 6 ta formula to‘g‘ri moslashtirildi</h2>
            <p style="font-size: 0.92rem; color: var(--ink-primary); margin-bottom: 12px;">
              Vaqt: <strong class="mono">${elapsedSec}s</strong> • Xatolar: <strong class="mono">${mistakes}</strong>.
              Har safar ${MATCH_POOL.length} talik bazadan 6 ta yangi juftlik tasodifiy tanlanadi.
            </p>
            <button type="button" class="btn btn-primary" id="match-next-round">${icon("play")} Keyingi yangi partiya</button>
          </div>
        ` : ""}

        <div class="match-board">
          <div class="match-col">
            <span class="field-label">Masala sharti / Tushuncha</span>
            ${leftItems.map((item) => {
              const isMatched = matchedIds.has(item.id);
              const isSel = selectedLeft === item.id;
              const isErr = errorPair && errorPair.left === item.id;
              const cls = isMatched ? "is-matched" : isErr ? "is-error" : isSel ? "is-selected" : "";
              return `
                <button type="button" class="match-tile ${cls}" data-left="${item.id}" ${isMatched ? "disabled" : ""}>
                  <span style="display:block; font-size:0.74rem; color:var(--ink-muted); margin-bottom:2px;">${item.topic}</span>
                  ${item.scenario}
                </button>
              `;
            }).join("")}
          </div>

          <div class="match-col">
            <span class="field-label">Mos formula / teorema</span>
            ${rightItems.map((item) => {
              const isMatched = matchedIds.has(item.id);
              const isSel = selectedRight === item.id;
              const isErr = errorPair && errorPair.right === item.id;
              const cls = isMatched ? "is-matched" : isErr ? "is-error" : isSel ? "is-selected" : "";
              return `
                <button type="button" class="match-tile mono ${cls}" data-right="${item.id}" ${isMatched ? "disabled" : ""}>
                  ${item.formula}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelector("#match-exit").addEventListener("click", onBack);
    container.querySelector("#match-new").addEventListener("click", startRound);
    const nextBtn = container.querySelector("#match-next-round");
    if (nextBtn) nextBtn.addEventListener("click", startRound);

    container.querySelectorAll("[data-left]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedLeft = btn.dataset.left;
        if (selectedRight) tryEvaluate();
        else render();
      });
    });

    container.querySelectorAll("[data-right]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRight = btn.dataset.right;
        if (selectedLeft) tryEvaluate();
        else render();
      });
    });
  }

  startRound();

  return {
    destroy() {
      clearInterval(timerId);
      clearTimeout(mismatchTimeout);
    }
  };
}

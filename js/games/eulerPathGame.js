/**
 * Game 3: Eyler Chizig'i — Interactive SVG "Draw Without Lifting Pen" Graph Game.
 * Directly reinforces Topic 10 (Eulerian Circuits vs Semi-Eulerian Trails).
 */
import { icon } from "../icons.js";

const EULER_LEVELS = [
  {
    id: 1,
    title: "Konvert (Yarim-Eyler zanjiri)",
    hint: "2 ta toq darajali tugun (1 va 2) bor — aynan ulardan biridan boshlab chizing!",
    nodes: [
      { id: 0, label: "1", x: 170, y: 270 },
      { id: 1, label: "2", x: 430, y: 270 },
      { id: 2, label: "3", x: 170, y: 130 },
      { id: 3, label: "4", x: 430, y: 130 },
      { id: 4, label: "5", x: 300, y: 45 }
    ],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3], [1, 2], [2, 4], [3, 4]]
  },
  {
    id: 2,
    title: "Kapalak grafi (Eyler sikli)",
    hint: "Barcha tugunlar darajasi juft (2, 2, 4, 2, 2) — istalgan tugundan boshlab qaytib kelish mumkin!",
    nodes: [
      { id: 0, label: "1", x: 120, y: 80 },
      { id: 1, label: "2", x: 120, y: 250 },
      { id: 2, label: "3", x: 300, y: 165 },
      { id: 3, label: "4", x: 480, y: 80 },
      { id: 4, label: "5", x: 480, y: 250 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]]
  },
  {
    id: 3,
    title: "Olmos halqasi (Eyler sikli)",
    hint: "Har bir tugun darajasi juft (2 va 4) — yopiq Eyler sikli mavjud.",
    nodes: [
      { id: 0, label: "A", x: 110, y: 165 },
      { id: 1, label: "B", x: 235, y: 65 },
      { id: 2, label: "C", x: 235, y: 265 },
      { id: 3, label: "D", x: 365, y: 65 },
      { id: 4, label: "E", x: 365, y: 265 },
      { id: 5, label: "F", x: 490, y: 165 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]
  },
  {
    id: 4,
    title: "Qo‘shaloq uchburchak (Yarim-Eyler)",
    hint: "Aynan 2 ta toq tugunni (qizil hoshiyali) toping va ulardan biridan boshlang!",
    nodes: [
      { id: 0, label: "1", x: 120, y: 165 },
      { id: 1, label: "2", x: 240, y: 60 },
      { id: 2, label: "3", x: 240, y: 270 },
      { id: 3, label: "4", x: 375, y: 60 },
      { id: 4, label: "5", x: 375, y: 270 },
      { id: 5, label: "6", x: 490, y: 165 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [2, 3], [3, 5], [4, 5]]
  },
  {
    id: 5,
    title: "Oktaedr proyeksiyasi (Eyler sikli)",
    hint: "Barcha 6 tugunning darajasi 4 ga teng — barcha 12 qirradan 1 martadan o‘ting!",
    nodes: [
      { id: 0, label: "1", x: 300, y: 40 },
      { id: 1, label: "2", x: 130, y: 115 },
      { id: 2, label: "3", x: 470, y: 115 },
      { id: 3, label: "4", x: 130, y: 240 },
      { id: 4, label: "5", x: 470, y: 240 },
      { id: 5, label: "6", x: 300, y: 300 }
    ],
    edges: [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [1, 2], [1, 3], [1, 5],
      [2, 4], [2, 5],
      [3, 4], [3, 5], [4, 5]
    ]
  }
];

function edgeKey(u, v) {
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

export function mountEulerPathGame(container, { appState, onRecord, onBack, onToast }) {
  let levelIdx = 0;
  let path = []; // sequence of node ids
  let usedEdges = new Set();
  let won = false;

  function getLevel() {
    return EULER_LEVELS[levelIdx];
  }

  function resetLevel() {
    path = [];
    usedEdges = new Set();
    won = false;
    render();
  }

  function getRemainingDegrees(level) {
    const degs = new Array(level.nodes.length).fill(0);
    for (const [u, v] of level.edges) {
      if (!usedEdges.has(edgeKey(u, v))) {
        degs[u] += 1;
        degs[v] += 1;
      }
    }
    return degs;
  }

  function handleNodeClick(nodeId) {
    if (won) return;
    const level = getLevel();
    if (path.length === 0) {
      path.push(nodeId);
      render();
      return;
    }

    const current = path[path.length - 1];
    if (current === nodeId) return;

    const k = edgeKey(current, nodeId);
    const exists = level.edges.some(([u, v]) => edgeKey(u, v) === k);
    if (!exists) {
      onToast("Bu ikki tugun o‘rtasida qirra yo‘q");
      return;
    }
    if (usedEdges.has(k)) {
      onToast("Bu qirradan allaqachon o‘tilgan!");
      return;
    }

    usedEdges.add(k);
    path.push(nodeId);

    if (usedEdges.size === level.edges.length) {
      won = true;
      const cleared = Math.max(appState.gameRecords.eulerLevelsCleared || 0, levelIdx + 1);
      onRecord({ eulerLevelsCleared: cleared }, 30);
      onToast(`${level.title} muvaffaqiyatli yechim topdi!`);
    }
    render();
  }

  function undoStep() {
    if (path.length <= 1) {
      resetLevel();
      return;
    }
    const last = path.pop();
    const prev = path[path.length - 1];
    usedEdges.delete(edgeKey(prev, last));
    won = false;
    render();
  }

  function render() {
    const level = getLevel();
    const remDeg = getRemainingDegrees(level);
    const current = path.length > 0 ? path[path.length - 1] : null;
    const isStuck = !won && current !== null && remDeg[current] === 0;

    // Build edge step index map
    const stepMap = new Map();
    for (let i = 1; i < path.length; i += 1) {
      stepMap.set(edgeKey(path[i - 1], path[i]), i);
    }

    const edgesSvg = level.edges.map(([u, v]) => {
      const n1 = level.nodes[u];
      const n2 = level.nodes[v];
      const k = edgeKey(u, v);
      const isUsed = usedEdges.has(k);
      const isReachable = !won && current !== null && !isUsed && (u === current || v === current);
      const stroke = isUsed ? "#0F766E" : isReachable ? "#B45309" : "#CBD5E1";
      const sw = isUsed ? 4.5 : isReachable ? 3.2 : 2.4;
      const mx = (n1.x + n2.x) / 2;
      const my = (n1.y + n2.y) / 2;
      const stepNum = stepMap.get(k);

      return `
        <line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}"
              stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"
              ${isReachable ? 'stroke-dasharray="6 4"' : ""} />
        ${stepNum ? `
          <circle cx="${mx}" cy="${my}" r="10" fill="#0F766E"/>
          <text x="${mx}" y="${my + 3.5}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">${stepNum}</text>
        ` : ""}
      `;
    }).join("");

    const nodesSvg = level.nodes.map((node) => {
      const isCur = current === node.id;
      const isOddInitial = path.length === 0 && remDeg[node.id] % 2 === 1;
      const fill = isCur ? "#0F766E" : isOddInitial ? "#FEF2F2" : "#FFFFFF";
      const stroke = isCur ? "#0F766E" : isOddInitial ? "#B91C1C" : "#334155";
      const textFill = isCur ? "#FFFFFF" : "#18181B";

      return `
        <g class="svg-node-group" data-node="${node.id}" role="button" tabindex="0" aria-label="Tugun ${node.label}, qolgan daraja ${remDeg[node.id]}">
          <circle cx="${node.x}" cy="${node.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>
          <text x="${node.x}" y="${node.y + 4}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="${textFill}" text-anchor="middle">${node.label}</text>
          <text x="${node.x}" y="${node.y + 36}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="${isOddInitial ? "#B91C1C" : "#71717A"}" text-anchor="middle">deg:${remDeg[node.id]}</text>
        </g>
      `;
    }).join("");

    container.innerHTML = `
      <div class="quiz-stage" style="max-width: 880px;">
        <div class="game-hud">
          <button type="button" class="btn btn-ghost" id="euler-exit">${icon("arrowLeft")} O‘yinlarga qaytish</button>
          <div class="hud-metrics">
            <div class="hud-stat">
              <span class="hud-label">Bosqich</span>
              <span class="hud-value">${levelIdx + 1} / ${EULER_LEVELS.length}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">O‘tilgan qirralar</span>
              <span class="hud-value">${usedEdges.size} / ${level.edges.length}</span>
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-secondary" id="euler-undo" ${path.length === 0 ? "disabled" : ""}>${icon("undo")} Orqaga</button>
            <button type="button" class="btn btn-secondary" id="euler-reset">${icon("refresh")} Qayta</button>
          </div>
        </div>

        <div class="graph-canvas-wrap">
          <div style="width:100%; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <h2 class="panel-heading" style="margin-bottom:2px;">${level.id}-bosqich: ${level.title}</h2>
              <p style="font-size:0.86rem; color:var(--ink-secondary);">${level.hint}</p>
            </div>
            <div class="segmented">
              ${EULER_LEVELS.map((lv, i) => `
                <button type="button" class="seg-btn ${i === levelIdx ? "is-active" : ""}" data-lv="${i}">${lv.id}</button>
              `).join("")}
            </div>
          </div>

          <svg class="interactive-svg" viewBox="0 0 600 340" aria-label="${level.title}">
            ${edgesSvg}
            ${nodesSvg}
          </svg>

          ${won ? `
            <div class="explanation-box is-ok" style="width:100%; margin-top:0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <div class="explanation-title">Barakalla! Barcha ${level.edges.length} ta qirra bir martadan chizildi.</div>
                <div class="explanation-body mono">Marshrut: ${path.map((id) => level.nodes[id].label).join(" → ")}</div>
              </div>
              ${levelIdx < EULER_LEVELS.length - 1
                ? `<button type="button" class="btn btn-primary" id="euler-next">Keyingi bosqich ${icon("arrowRight")}</button>`
                : `<button type="button" class="btn btn-primary" id="euler-replay">${icon("refresh")} 1-bosqichdan qayta</button>`}
            </div>
          ` : isStuck ? `
            <div class="explanation-box is-err" style="width:100%; margin-top:0;">
              <div class="explanation-title">Boshi berk ko‘cha! Bu tugundan boshqa bo‘sh qirra qolmadi.</div>
              <div class="explanation-body">“Orqaga” tugmasini bosib boshqa qirradan yuring yoki toq darajali tugundan boshlang.</div>
            </div>
          ` : `
            <p style="font-size:0.84rem; color:var(--ink-muted);">
              ${path.length === 0 ? "Boshlash uchun ixtiyoriy tugunni bosing (agar qizil toq tugunlar bo‘lsa, ulardan boshlang)." : "Sariq punktir qirralar bo‘ylab keyingi qo‘shni tugunni bosing."}
            </p>
          `}
        </div>
      </div>
    `;

    container.querySelector("#euler-exit").addEventListener("click", onBack);
    container.querySelector("#euler-undo").addEventListener("click", undoStep);
    container.querySelector("#euler-reset").addEventListener("click", resetLevel);

    container.querySelectorAll("[data-lv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        levelIdx = Number(btn.dataset.lv);
        resetLevel();
      });
    });

    container.querySelectorAll("[data-node]").forEach((g) => {
      const id = Number(g.dataset.node);
      g.addEventListener("click", () => handleNodeClick(id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleNodeClick(id);
        }
      });
    });

    const nextBtn = container.querySelector("#euler-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        levelIdx += 1;
        resetLevel();
      });
    }
    const replayBtn = container.querySelector("#euler-replay");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        levelIdx = 0;
        resetLevel();
      });
    }
  }

  render();
  return { destroy() {} };
}

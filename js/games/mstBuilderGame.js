/**
 * Game 4: MST Quruvchi — Interactive Procedural Minimum Spanning Tree (Kruskal/Prim) Builder.
 * Every round generates a fresh weighted connected graph, computes exact Kruskal optimal weight,
 * detects cycles live as the user clicks edges, and awards victory when optimal MST is built.
 */
import { randInt, computeMSTKruskal, hasCycle, isGraphConnected } from "../engine/mathUtils.js";
import { icon } from "../icons.js";

const TOPOLOGIES = [
  {
    name: "5 tugunli Data Center",
    nodes: [
      { id: 0, label: "A", x: 95, y: 170 },
      { id: 1, label: "B", x: 255, y: 65 },
      { id: 2, label: "C", x: 255, y: 275 },
      { id: 3, label: "D", x: 465, y: 65 },
      { id: 4, label: "E", x: 465, y: 275 }
    ],
    pairs: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4]]
  },
  {
    name: "6 tugunli Shahar Tarmog‘i",
    nodes: [
      { id: 0, label: "A", x: 85, y: 170 },
      { id: 1, label: "B", x: 225, y: 60 },
      { id: 2, label: "C", x: 225, y: 280 },
      { id: 3, label: "D", x: 385, y: 60 },
      { id: 4, label: "E", x: 385, y: 280 },
      { id: 5, label: "F", x: 520, y: 170 }
    ],
    pairs: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4], [3, 5], [4, 5]]
  },
  {
    name: "7 tugunli Optik Magistral",
    nodes: [
      { id: 0, label: "A", x: 80, y: 170 },
      { id: 1, label: "B", x: 215, y: 55 },
      { id: 2, label: "C", x: 215, y: 285 },
      { id: 3, label: "D", x: 325, y: 170 },
      { id: 4, label: "E", x: 435, y: 55 },
      { id: 5, label: "F", x: 435, y: 285 },
      { id: 6, label: "G", x: 545, y: 170 }
    ],
    pairs: [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5], [4, 6], [5, 6], [4, 5]]
  }
];

export function mountMstBuilderGame(container, { appState, onRecord, onBack, onToast }) {
  let topoIdx = 0;
  let graph = null;
  let optimal = null;
  let selectedIds = new Set();
  let hintEdgeId = null;
  let won = false;
  let subOptimalMsg = "";

  function generateGraph() {
    const topo = TOPOLOGIES[topoIdx];
    const maxW = 8 + topoIdx * 4;
    const edges = topo.pairs.map(([u, v], i) => ({
      id: `e${i}`,
      u,
      v,
      w: randInt(1, maxW)
    }));
    graph = { name: topo.name, nodes: topo.nodes, edges };
    optimal = computeMSTKruskal(topo.nodes.length, edges);
    selectedIds = new Set();
    hintEdgeId = null;
    won = false;
    subOptimalMsg = "";
    render();
  }

  function getSelectedEdges() {
    return graph.edges.filter((e) => selectedIds.has(e.id));
  }

  function toggleEdge(edgeId) {
    if (won) return;
    hintEdgeId = null;
    subOptimalMsg = "";

    if (selectedIds.has(edgeId)) {
      selectedIds.delete(edgeId);
      render();
      return;
    }

    const candidateList = [...getSelectedEdges(), graph.edges.find((e) => e.id === edgeId)];
    if (hasCycle(graph.nodes.length, candidateList)) {
      onToast("Sikl hosil bo‘ldi! Daraxtda yopiq sikl bo‘lishi mumkin emas.");
      return;
    }

    selectedIds.add(edgeId);
    const currentEdges = getSelectedEdges();
    const targetCount = graph.nodes.length - 1;

    if (currentEdges.length === targetCount && isGraphConnected(graph.nodes.length, currentEdges)) {
      const currentCost = currentEdges.reduce((sum, e) => sum + e.w, 0);
      if (currentCost === optimal.totalWeight) {
        won = true;
        const cleared = (appState.gameRecords.mstLevelsCleared || 0) + 1;
        onRecord({ mstLevelsCleared: cleared }, 35);
        onToast(`Minimal Ostov Daraxti topildi! Optimal narx = ${optimal.totalWeight}`);
      } else {
        subOptimalMsg = `Barcha tugunlar bog‘landi (narx = ${currentCost}), lekin arzonroq Ostov daraxti mavjud (minimal narx = ${optimal.totalWeight}). Qimmatroq qirrani bosib olib tashlang va arzonrog‘ini tanlang!`;
      }
    }
    render();
  }

  function showHint() {
    if (won) return;
    const nextOptimal = optimal.mstEdges.find((e) => !selectedIds.has(e.id));
    if (nextOptimal) {
      hintEdgeId = nextOptimal.id;
      const uLab = graph.nodes[nextOptimal.u].label;
      const vLab = graph.nodes[nextOptimal.v].label;
      onToast(`Kruskal maslahati: (${uLab}, ${vLab}) = ${nextOptimal.w} qirrasini ko‘rib chiqing`);
      render();
    }
  }

  function render() {
    const selEdges = getSelectedEdges();
    const curCost = selEdges.reduce((acc, e) => acc + e.w, 0);
    const needed = graph.nodes.length - 1;

    const edgesSvg = graph.edges.map((e) => {
      const n1 = graph.nodes[e.u];
      const n2 = graph.nodes[e.v];
      const isSel = selectedIds.has(e.id);
      const isHint = hintEdgeId === e.id;
      const stroke = isSel ? "#0F766E" : isHint ? "#B45309" : "#CBD5E1";
      const sw = isSel ? 4.5 : isHint ? 3.8 : 2.5;
      const mx = (n1.x + n2.x) / 2;
      const my = (n1.y + n2.y) / 2;

      return `
        <g data-edge="${e.id}" role="button" tabindex="0" aria-label="Qirra ${n1.label}-${n2.label}, og‘irligi ${e.w}">
          <line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" class="svg-edge-hit"/>
          <line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${isHint ? 'stroke-dasharray="6 4"' : ""}/>
          <rect x="${mx - 15}" y="${my - 12}" width="30" height="24" rx="6"
                fill="${isSel ? "#0F766E" : isHint ? "#FEF3C7" : "#FFFFFF"}"
                stroke="${isSel ? "#0F766E" : isHint ? "#B45309" : "#CBC7BC"}" stroke-width="1.5" style="cursor:pointer;"/>
          <text x="${mx}" y="${my + 4.5}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700"
                fill="${isSel ? "#FFFFFF" : isHint ? "#B45309" : "#18181B"}" text-anchor="middle" style="pointer-events:none;">${e.w}</text>
        </g>
      `;
    }).join("");

    const nodesSvg = graph.nodes.map((n) => `
      <circle cx="${n.x}" cy="${n.y}" r="20" fill="#FFFFFF" stroke="#18181B" stroke-width="2.4"/>
      <text x="${n.x}" y="${n.y + 4.5}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#18181B" text-anchor="middle">${n.label}</text>
    `).join("");

    container.innerHTML = `
      <div class="quiz-stage" style="max-width: 900px;">
        <div class="game-hud">
          <button type="button" class="btn btn-ghost" id="mst-exit">${icon("arrowLeft")} O‘yinlarga qaytish</button>
          <div class="hud-metrics">
            <div class="hud-stat">
              <span class="hud-label">Qirralar (n−1)</span>
              <span class="hud-value">${selEdges.length} / ${needed}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Joriy xarajat</span>
              <span class="hud-value">${curCost}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-label">Yechilgan MST</span>
              <span class="hud-value">${appState.gameRecords.mstLevelsCleared || 0}</span>
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-secondary" id="mst-hint">${icon("spark")} Yordam</button>
            <button type="button" class="btn btn-secondary" id="mst-new">${icon("refresh")} Yangi graf</button>
          </div>
        </div>

        <div class="graph-canvas-wrap">
          <div style="width:100%; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <h2 class="panel-heading" style="margin-bottom:2px;">${graph.name} — Minimal Ostov Daraxti</h2>
              <p style="font-size:0.86rem; color:var(--ink-secondary);">
                Barcha ${graph.nodes.length} ta tugunni sikl hosil qilmasdan ENG ARZON ${needed} ta kabel bilan ulang (qirralarni bosing).
              </p>
            </div>
            <div class="segmented">
              ${TOPOLOGIES.map((t, i) => `
                <button type="button" class="seg-btn ${i === topoIdx ? "is-active" : ""}" data-topo="${i}">${t.nodes.length} tugun</button>
              `).join("")}
            </div>
          </div>

          <svg class="interactive-svg" viewBox="0 0 620 340" aria-label="Tarozili graf">
            ${edgesSvg}
            ${nodesSvg}
          </svg>

          ${won ? `
            <div class="explanation-box is-ok" style="width:100%; margin-top:0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <div class="explanation-title">Ideal natija! Minimal Ostov Daraxti narxi: W = ${optimal.totalWeight}</div>
                <div class="explanation-body mono">Tanlangan qirralar: ${selEdges.map((e) => `(${graph.nodes[e.u].label},${graph.nodes[e.v].label})=${e.w}`).join(" + ")}</div>
              </div>
              <button type="button" class="btn btn-primary" id="mst-next">${icon("refresh")} Yangi tasodifiy graf</button>
            </div>
          ` : subOptimalMsg ? `
            <div class="explanation-box is-err" style="width:100%; margin-top:0;">
              <div class="explanation-title">Yechim hali minimal emas</div>
              <div class="explanation-body">${subOptimalMsg}</div>
            </div>
          ` : `
            <p style="font-size:0.84rem; color:var(--ink-muted);">
              Kruskal qoidasi: har safar sikl hosil qilmaydigan eng kichik og‘irlikdagi qirrani tanlang. Tanlangan qirrani qayta bosib bekor qilish mumkin.
            </p>
          `}
        </div>
      </div>
    `;

    container.querySelector("#mst-exit").addEventListener("click", onBack);
    container.querySelector("#mst-hint").addEventListener("click", showHint);
    container.querySelector("#mst-new").addEventListener("click", generateGraph);
    const nextBtn = container.querySelector("#mst-next");
    if (nextBtn) nextBtn.addEventListener("click", generateGraph);

    container.querySelectorAll("[data-topo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        topoIdx = Number(btn.dataset.topo);
        generateGraph();
      });
    });

    container.querySelectorAll("[data-edge]").forEach((g) => {
      const id = g.dataset.edge;
      g.addEventListener("click", () => toggleEdge(id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleEdge(id);
        }
      });
    });
  }

  generateGraph();
  return { destroy() {} };
}

/**
 * Formula & Notes Reference View: Searchable cheat sheet for all syllabus topics.
 */
import { TOPICS } from "../data/topics.js";
import { icon } from "../icons.js";

export function renderNotesView(container, { onDrillTopic }) {
  let query = "";

  function renderList() {
    const q = query.trim().toLowerCase();
    const filtered = TOPICS.filter((t) => {
      if (!q) return true;
      const blob = `${t.id} ${t.title} ${t.summary} ${t.formulas.join(" ")} ${t.keyNote}`.toLowerCase();
      return blob.includes(q);
    });

    const listRoot = container.querySelector("#notes-list");
    if (!listRoot) return;

    if (filtered.length === 0) {
      listRoot.innerHTML = `
        <div class="empty-state">
          <p><strong>“${escapeHtml(query)}”</strong> bo‘yicha mos mavzu yoki formula topilmadi.</p>
          <button type="button" class="btn btn-secondary" id="clear-search-btn">Qidiruvni tozalash</button>
        </div>
      `;
      listRoot.querySelector("#clear-search-btn").addEventListener("click", () => {
        query = "";
        container.querySelector("#notes-search").value = "";
        renderList();
      });
      return;
    }

    listRoot.innerHTML = filtered.map((t, i) => `
      <details class="note-card" ${i === 0 || q ? "open" : ""}>
        <summary class="note-summary">
          <span style="display:flex; align-items:center; gap:10px;">
            <span class="topic-num">${String(t.id).padStart(2, "0")}</span>
            <span>${t.title}</span>
          </span>
          <span class="tag">${t.formulas.length} formula</span>
        </summary>
        <div class="note-body">
          <p style="font-size:0.88rem; color:var(--ink-secondary);">${t.summary}</p>
          <div style="display:grid; gap:8px;">
            ${t.formulas.map((f) => `<div class="formula-pill">${f}</div>`).join("")}
          </div>
          <p style="font-size:0.86rem; color:var(--ink-primary);"><strong>Eslab qoling:</strong> ${t.keyNote}</p>
          <div>
            <button type="button" class="btn btn-secondary" data-note-drill="${t.id}">
              ${icon("play")} Shu mavzudan mashq qilish
            </button>
          </div>
        </div>
      </details>
    `).join("");

    listRoot.querySelectorAll("[data-note-drill]").forEach((btn) => {
      btn.addEventListener("click", () => onDrillTopic(Number(btn.dataset.noteDrill)));
    });
  }

  container.innerHTML = `
    <header class="page-header">
      <div>
        <h1 class="page-title">Formulalar va qisqa konspekt</h1>
        <p class="page-subtitle">${TOPICS.length} ta mavzuning asosiy formulalari, teoremalari va tezkor eslatmalari.</p>
      </div>
      <div class="field-group" style="min-width: 260px;">
        <label class="sr-only" for="notes-search">Formula yoki mavzu qidirish</label>
        <input type="search" id="notes-search" class="text-input" placeholder="Masalan: Eyler, BFS, Deykstra, Digraf, Kruskal..." />
      </div>
    </header>
    <div id="notes-list"></div>
  `;

  container.querySelector("#notes-search").addEventListener("input", (e) => {
    query = e.target.value;
    renderList();
  });

  renderList();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

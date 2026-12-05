/**
 * Lightweight, crisp inline SVG visual generators for quiz questions.
 * All visuals match the Warm Tactile Academic palette (#0F766E accent, #18181B ink).
 */

export function renderVennSVG({ labelA = "A", labelB = "B", onlyA = "", both = "", onlyB = "", highlight = "none" }) {
  const fillA = (highlight === "union" || highlight === "diff" || highlight === "symdiff") ? "#CCFBF1" : "rgba(15,118,110,0.06)";
  const fillB = (highlight === "union" || highlight === "symdiff") ? "#CCFBF1" : "rgba(24,24,27,0.04)";
  const interFill = (highlight === "inter" || highlight === "union") ? "#99F6E4" : "#FFFFFF";

  return `
    <svg width="340" height="170" viewBox="0 0 340 170" role="img" aria-label="Venn diagrammasi: ${labelA} va ${labelB}">
      <defs>
        <clipPath id="venn-clip-a"><circle cx="128" cy="88" r="60"/></clipPath>
      </defs>
      <rect x="6" y="6" width="328" height="158" rx="10" fill="#FFFFFF" stroke="#E2E0D8" stroke-width="1.5"/>
      <circle cx="128" cy="88" r="60" fill="${fillA}" stroke="#0F766E" stroke-width="2.2"/>
      <circle cx="212" cy="88" r="60" fill="${fillB}" stroke="#334155" stroke-width="2.2"/>
      <circle cx="212" cy="88" r="60" fill="${interFill}" clip-path="url(#venn-clip-a)" opacity="0.88"/>
      <circle cx="128" cy="88" r="60" fill="none" stroke="#0F766E" stroke-width="2.2"/>
      <circle cx="212" cy="88" r="60" fill="none" stroke="#334155" stroke-width="2.2"/>
      <text x="86" y="26" font-size="13" font-weight="700" fill="#0F766E" text-anchor="middle">${labelA}</text>
      <text x="254" y="26" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">${labelB}</text>
      <text x="98" y="92" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#18181B" text-anchor="middle">${onlyA}</text>
      <text x="170" y="92" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0F766E" text-anchor="middle">${both}</text>
      <text x="242" y="92" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#18181B" text-anchor="middle">${onlyB}</text>
    </svg>
  `;
}

export function renderGridSVG(cols, rows) {
  const cell = 38;
  const padX = 48;
  const padY = 28;
  const w = cols * cell + padX * 2;
  const h = rows * cell + padY * 2;
  let lines = "";
  for (let c = 0; c <= cols; c += 1) {
    const x = padX + c * cell;
    lines += `<line x1="${x}" y1="${padY}" x2="${x}" y2="${padY + rows * cell}" stroke="#CBD5E1" stroke-width="1.6"/>`;
  }
  for (let r = 0; r <= rows; r += 1) {
    const y = padY + r * cell;
    lines += `<line x1="${padX}" y1="${y}" x2="${padX + cols * cell}" y2="${y}" stroke="#CBD5E1" stroke-width="1.6"/>`;
  }
  const startX = padX;
  const startY = padY + rows * cell;
  const endX = padX + cols * cell;
  const endY = padY;

  return `
    <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Panjara: (0,0) dan (${cols},${rows}) gacha">
      ${lines}
      <circle cx="${startX}" cy="${startY}" r="7" fill="#0F766E"/>
      <text x="${startX - 8}" y="${startY + 18}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#0F766E" text-anchor="middle">(0,0)</text>
      <circle cx="${endX}" cy="${endY}" r="7" fill="#B45309"/>
      <text x="${endX + 4}" y="${endY - 11}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">(${cols},${rows})</text>
    </svg>
  `;
}

function buildArrowPolygon(x1, y1, x2, y2, nodeRadius, color) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return "";
  const ux = dx / len;
  const uy = dy / len;
  const tipX = x2 - ux * (nodeRadius + 2);
  const tipY = y2 - uy * (nodeRadius + 2);
  const baseX = tipX - ux * 9;
  const baseY = tipY - uy * 9;
  const px = -uy * 4.2;
  const py = ux * 4.2;
  const pts = `${tipX.toFixed(1)},${tipY.toFixed(1)} ${(baseX + px).toFixed(1)},${(baseY + py).toFixed(1)} ${(baseX - px).toFixed(1)},${(baseY - py).toFixed(1)}`;
  return `<polygon points="${pts}" fill="${color}"/>`;
}

export function renderWeightedGraphSVG({
  nodes,
  edges,
  highlightIds = [],
  directed = false,
  highlightNodes = [],
  subLabels = {},
}) {
  const hlSet = new Set(highlightIds);
  const hlNodeSet = new Set(highlightNodes);
  const edgeKeys = new Set(edges.map((e) => `${e.u}->${e.v}`));
  let edgeSvg = "";

  for (const e of edges) {
    const n1 = nodes[e.u];
    const n2 = nodes[e.v];
    const isHl = hlSet.has(e.id);
    const stroke = isHl ? "#0F766E" : "#94A3B8";
    const sw = isHl ? 3.2 : 2;

    // Offset reciprocal directed edges slightly so u->v and v->u remain visually distinct
    const hasReverse = directed && edgeKeys.has(`${e.v}->${e.u}`);
    const dx = n2.x - n1.x;
    const dy = n2.y - n1.y;
    const len = Math.hypot(dx, dy) || 1;
    const ox = hasReverse ? (-dy / len) * 6 : 0;
    const oy = hasReverse ? (dx / len) * 6 : 0;

    const x1 = n1.x + ox;
    const y1 = n1.y + oy;
    const x2 = n2.x + ox;
    const y2 = n2.y + oy;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;

    edgeSvg += `
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>
      ${directed ? buildArrowPolygon(x1, y1, x2, y2, 18, isHl ? "#0F766E" : "#64748B") : ""}
      ${e.w !== undefined ? `
        <rect x="${mx - 12}" y="${my - 10}" width="24" height="20" rx="5" fill="#FFFFFF" stroke="${isHl ? "#0F766E" : "#E2E0D8"}" stroke-width="1.2"/>
        <text x="${mx}" y="${my + 4}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="${isHl ? "#0F766E" : "#18181B"}" text-anchor="middle">${e.w}</text>
      ` : ""}
    `;
  }

  let nodeSvg = "";
  nodes.forEach((n, idx) => {
    const isHl = hlNodeSet.has(idx);
    const sub = subLabels[idx];
    nodeSvg += `
      <circle cx="${n.x}" cy="${n.y}" r="18" fill="${isHl ? "#E6F4F1" : "#FFFFFF"}" stroke="${isHl ? "#B45309" : "#0F766E"}" stroke-width="${isHl ? "2.8" : "2.4"}"/>
      <text x="${n.x}" y="${n.y + 4}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#18181B" text-anchor="middle">${n.label}</text>
      ${sub ? `<text x="${n.x}" y="${n.y - 22}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#B45309" text-anchor="middle">${sub}</text>` : ""}
    `;
  });

  return `
    <svg width="360" height="200" viewBox="0 0 360 200" role="img" aria-label="${directed ? "Yo‘naltirilgan graf sxemasi" : "Graf sxemasi"}">
      ${edgeSvg}
      ${nodeSvg}
    </svg>
  `;
}

export function renderDegreeRowSVG(degrees) {
  const spacing = 54;
  const w = Math.max(240, degrees.length * spacing + 40);
  let items = "";
  degrees.forEach((deg, idx) => {
    const cx = 34 + idx * spacing;
    const isOdd = deg % 2 === 1;
    const stroke = isOdd ? "#B91C1C" : "#0F766E";
    const fill = isOdd ? "#FEF2F2" : "#E6F4F1";
    items += `
      <circle cx="${cx}" cy="44" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      <text x="${cx}" y="48" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="${stroke}" text-anchor="middle">${deg}</text>
      <text x="${cx}" y="78" font-family="JetBrains Mono, monospace" font-size="10" fill="#71717A" text-anchor="middle">v${idx + 1}</text>
    `;
  });
  return `
    <svg width="${w}" height="90" viewBox="0 0 ${w} 90" role="img" aria-label="Tugun darajalari: ${degrees.join(", ")}">
      ${items}
    </svg>
  `;
}

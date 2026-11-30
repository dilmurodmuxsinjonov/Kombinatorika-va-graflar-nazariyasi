/**
 * Pure mathematical, combinatorial, and graph-algorithm utilities.
 * All computations are exact and deterministic.
 */

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function sampleUnique(arr, count) {
  return shuffle(arr).slice(0, Math.min(count, arr.length));
}

export function factorial(n) {
  if (n < 0) return 0;
  let res = 1;
  for (let i = 2; i <= n; i += 1) res *= i;
  return res;
}

export function nPr(n, k) {
  if (k < 0 || k > n) return 0;
  let res = 1;
  for (let i = 0; i < k; i += 1) res *= (n - i);
  return res;
}

export function nCr(n, k) {
  if (k < 0 || k > n) return 0;
  const r = Math.min(k, n - k);
  let num = 1;
  let den = 1;
  for (let i = 1; i <= r; i += 1) {
    num *= (n - r + i);
    den *= i;
  }
  return Math.round(num / den);
}

export function multinomial(counts) {
  const total = counts.reduce((acc, c) => acc + c, 0);
  let res = factorial(total);
  for (const c of counts) {
    res /= factorial(c);
  }
  return Math.round(res);
}

export function fibonacci(n) {
  if (n <= 0) return 0;
  if (n <= 2) return 1;
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i += 1) {
    [a, b] = [b, a + b];
  }
  return b;
}

export function formatNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/**
 * Generates 4 guaranteed unique numeric options (formatted strings) with shuffled correctIndex.
 */
export function buildNumericOptions(correct, rawCandidates = [], suffix = "") {
  const seen = new Set([correct]);
  const distractors = [];

  for (const cand of rawCandidates) {
    const rounded = Math.round(cand);
    if (Number.isFinite(rounded) && rounded >= 0 && !seen.has(rounded)) {
      seen.add(rounded);
      distractors.push(rounded);
    }
    if (distractors.length === 3) break;
  }

  let step = Math.max(1, Math.round(Math.abs(correct) * 0.15));
  let guard = 0;
  while (distractors.length < 3 && guard < 100) {
    guard += 1;
    const delta = (guard % 2 === 0 ? 1 : -1) * (step + Math.floor(guard / 2));
    const alt = correct + delta;
    if (alt >= 0 && !seen.has(alt)) {
      seen.add(alt);
      distractors.push(alt);
    }
  }

  const fmt = (val) => `${formatNum(val)}${suffix ? ` ${suffix}` : ""}`;
  const correctLabel = fmt(correct);
  const all = shuffle([correctLabel, ...distractors.slice(0, 3).map(fmt)]);
  return {
    options: all,
    correctIndex: all.indexOf(correctLabel),
  };
}

/**
 * Generates 4 guaranteed unique text options with shuffled correctIndex.
 */
export function buildTextOptions(correct, distractors) {
  const unique = [];
  const seen = new Set([correct]);
  for (const d of distractors) {
    if (d && !seen.has(d)) {
      seen.add(d);
      unique.push(d);
    }
    if (unique.length === 3) break;
  }
  const all = shuffle([correct, ...unique]);
  return {
    options: all,
    correctIndex: all.indexOf(correct),
  };
}

/**
 * Disjoint Set Union (Union-Find) for Kruskal MST & Cycle Detection.
 */
class DSU {
  constructor(size) {
    this.parent = Array.from({ length: size }, (_, i) => i);
    this.rank = new Array(size).fill(0);
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else {
      this.parent[rb] = ra;
      this.rank[ra] += 1;
    }
    return true;
  }
}

/**
 * Exact Kruskal Minimum Spanning Tree solver.
 * Edges are objects: { id?, u, v, w } with 0-indexed node ids.
 */
export function computeMSTKruskal(numNodes, edges) {
  const sorted = [...edges].sort((a, b) => a.w - b.w);
  const dsu = new DSU(numNodes);
  const mstEdges = [];
  let totalWeight = 0;

  for (const edge of sorted) {
    if (dsu.union(edge.u, edge.v)) {
      mstEdges.push(edge);
      totalWeight += edge.w;
      if (mstEdges.length === numNodes - 1) break;
    }
  }
  return {
    totalWeight,
    mstEdges,
    isSpanning: mstEdges.length === numNodes - 1,
  };
}

/**
 * Checks whether adding a set of edges forms any cycle.
 */
export function hasCycle(numNodes, edges) {
  const dsu = new DSU(numNodes);
  for (const edge of edges) {
    if (!dsu.union(edge.u, edge.v)) return true;
  }
  return false;
}

/**
 * Checks whether all nodes 0..numNodes-1 are connected via given edges.
 */
export function isGraphConnected(numNodes, edges) {
  if (numNodes <= 1) return true;
  const dsu = new DSU(numNodes);
  for (const edge of edges) dsu.union(edge.u, edge.v);
  const root = dsu.find(0);
  for (let i = 1; i < numNodes; i += 1) {
    if (dsu.find(i) !== root) return false;
  }
  return true;
}

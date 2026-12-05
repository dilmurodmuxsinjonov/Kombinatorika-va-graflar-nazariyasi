/**
 * Real localStorage persistence for mastery tracking, game high scores,
 * and cross-session question anti-repetition history.
 * Starts cleanly at 0 (zero fake vanity metrics).
 */
import { TOPICS } from "../data/topics.js";

const STORAGE_KEY = "kombinatorika_lab_state_v1";
const MAX_RECENT_SIGNATURES = 180;

function createDefaultState() {
  const topicStats = {};
  for (const t of TOPICS) {
    topicStats[t.id] = { solved: 0, correct: 0 };
  }
  return {
    xp: 0,
    totalSolved: 0,
    totalCorrect: 0,
    testsCompleted: 0,
    topicStats,
    recentSignatures: [],
    gameRecords: {
      blitzBestScore: 0,
      blitzBestStreak: 0,
      matchBestTimeSec: null,
      eulerLevelsCleared: 0,
      mstLevelsCleared: 0
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const base = createDefaultState();
    return {
      ...base,
      ...parsed,
      topicStats: { ...base.topicStats, ...(parsed.topicStats || {}) },
      gameRecords: { ...base.gameRecords, ...(parsed.gameRecords || {}) },
      recentSignatures: Array.isArray(parsed.recentSignatures) ? parsed.recentSignatures : []
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in private browsing mode
  }
}

export function recordAnswer(state, { topicId, isCorrect, signature, xpGain = 0 }) {
  const next = { ...state, topicStats: { ...state.topicStats } };
  next.totalSolved += 1;
  if (isCorrect) {
    next.totalCorrect += 1;
    next.xp += xpGain > 0 ? xpGain : 10;
  }
  const prevTopic = next.topicStats[topicId] || { solved: 0, correct: 0 };
  next.topicStats[topicId] = {
    solved: prevTopic.solved + 1,
    correct: prevTopic.correct + (isCorrect ? 1 : 0)
  };
  if (signature) {
    const filtered = next.recentSignatures.filter((s) => s !== signature);
    filtered.push(signature);
    next.recentSignatures = filtered.slice(-MAX_RECENT_SIGNATURES);
  }
  saveState(next);
  return next;
}

export function recordTestComplete(state, bonusXp = 25) {
  const next = {
    ...state,
    testsCompleted: state.testsCompleted + 1,
    xp: state.xp + bonusXp
  };
  saveState(next);
  return next;
}

export function updateGameRecord(state, patch, xpGain = 0) {
  const next = {
    ...state,
    xp: state.xp + xpGain,
    gameRecords: { ...state.gameRecords, ...patch }
  };
  saveState(next);
  return next;
}

export function resetAllProgress() {
  const fresh = createDefaultState();
  saveState(fresh);
  return fresh;
}

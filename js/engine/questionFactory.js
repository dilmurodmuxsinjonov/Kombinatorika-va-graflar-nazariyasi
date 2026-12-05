/**
 * Deduplicating Dual-Layer Question Factory.
 * Combines 45 parametric procedural generators + 45 curated conceptual questions
 * while enforcing strict signature-based anti-repetition both within a session
 * and across consecutive sessions.
 */
import { TOPICS } from "../data/topics.js";
import { GENERATORS_BY_TOPIC } from "./generators.js";
import { STATIC_BANK } from "../data/staticBank.js";
import { pick, shuffle } from "./mathUtils.js";

const ALL_TOPIC_IDS = TOPICS.map((t) => t.id);

/**
 * Generates a single non-repeating question from the requested topics and difficulty.
 */
export function generateUniqueQuestion({
  topicIds = ALL_TOPIC_IDS,
  difficulty = "all",
  sessionSeen = new Set(),
  recentSeen = new Set(),
  preferProcedural = 0.72
} = {}) {
  const activeTopics = topicIds.length > 0 ? topicIds : ALL_TOPIC_IDS;
  const staticPool = STATIC_BANK.filter(
    (q) => activeTopics.includes(q.topicId) && (difficulty === "all" || q.difficulty === difficulty)
  );

  // Attempt up to 40 fresh rolls before relaxing cross-session memory
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const strictRecent = attempt < 25;
    const useStatic = Math.random() > preferProcedural && staticPool.length > 0;

    let candidate = null;
    if (useStatic) {
      const unseenStatic = staticPool.filter(
        (q) => !sessionSeen.has(q.signature) && (!strictRecent || !recentSeen.has(q.signature))
      );
      if (unseenStatic.length > 0) {
        candidate = cloneAndShuffleStatic(pick(unseenStatic));
      }
    }

    if (!candidate) {
      const tId = pick(activeTopics);
      const gens = GENERATORS_BY_TOPIC[tId] || [];
      if (gens.length > 0) {
        candidate = pick(gens)();
      }
    }

    if (!candidate) continue;
    if (difficulty !== "all" && candidate.difficulty !== difficulty && attempt < 20) {
      continue;
    }
    if (sessionSeen.has(candidate.signature)) continue;
    if (strictRecent && recentSeen.has(candidate.signature)) continue;

    sessionSeen.add(candidate.signature);
    return candidate;
  }

  // Fallback: always return a valid generated question
  const fallbackTopic = pick(activeTopics);
  const fallbackGen = pick(GENERATORS_BY_TOPIC[fallbackTopic]);
  const q = fallbackGen();
  sessionSeen.add(q.signature);
  return q;
}

/**
 * Builds a complete balanced, non-repeating quiz set covering selected topics evenly.
 */
export function buildQuizSet({
  topicIds = ALL_TOPIC_IDS,
  count = 10,
  difficulty = "all",
  recentSignatures = []
} = {}) {
  const sessionSeen = new Set();
  const recentSeen = new Set(recentSignatures);
  const shuffledTopics = shuffle(topicIds.length > 0 ? topicIds : ALL_TOPIC_IDS);
  const questions = [];

  for (let i = 0; i < count; i += 1) {
    // Round-robin through shuffled topics so multi-topic quizzes cover evenly
    const targetTopic = shuffledTopics[i % shuffledTopics.length];
    const q = generateUniqueQuestion({
      topicIds: [targetTopic],
      difficulty,
      sessionSeen,
      recentSeen
    });
    questions.push(q);
  }
  return shuffle(questions);
}

function cloneAndShuffleStatic(q) {
  const correctText = q.options[q.correctIndex];
  const shuffledOpts = shuffle(q.options);
  return {
    ...q,
    options: shuffledOpts,
    correctIndex: shuffledOpts.indexOf(correctText)
  };
}

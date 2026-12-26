/**
 * Keyword retrieval over the portfolio knowledge chunks.
 *
 * Modelled on the approach used in DHEERGAYUSH: score every chunk against the
 * question, keep the best few, and send only those as context. Sending the
 * whole knowledge base on every turn made the model reach for the same
 * opening facts each time, which is why different questions were coming back
 * with near-identical answers.
 *
 * Deliberately lexical rather than embedding-based. The corpus is two dozen
 * chunks, the questions arrive from speech recognition (so they are short and
 * sometimes garbled), and an embedding call would add a network round trip to
 * a pipeline where latency is already the main complaint.
 */

import { KNOWLEDGE_CHUNKS } from "../data/assistantChunks.js";

const MAX_CHUNKS = 4;
const MIN_SCORE = 3;

/** Lowercase, strip punctuation, collapse whitespace. Keeps Telugu intact. */
function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Words too common to signal anything. Scoring on these would match
   everything equally and defeat the point. */
const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "do", "does", "did", "you",
  "your", "yours", "he", "him", "his", "me", "my", "i", "it", "its", "of",
  "to", "in", "on", "for", "and", "or", "but", "what", "which", "who", "how",
  "can", "could", "would", "should", "tell", "about", "with", "that", "this",
  "have", "has", "had", "be", "been", "am", "so", "any", "all", "more",
]);

function tokenize(text) {
  return normalize(text)
    .split(" ")
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

/**
 * Scores one chunk against the question.
 *
 * Keyword hits weigh most — they are the words a visitor actually says.
 * Title hits are next. Body hits are weakest, because a long chunk would
 * otherwise win on sheer length.
 */
function scoreChunk(chunk, query, queryTokens) {
  let score = 0;

  for (const keyword of chunk.keywords) {
    const kw = normalize(keyword);
    if (!kw) continue;

    // whole phrase present: strongest possible signal, weighted by specificity
    if (query.includes(kw)) {
      score += 6 + kw.length * 0.4;
      continue;
    }
    // otherwise, individual token overlap
    for (const token of queryTokens) {
      if (kw === token) score += 5;
      else if (kw.length >= 4 && (kw.includes(token) || token.includes(kw))) score += 2;
    }
  }

  const title = normalize(chunk.title);
  for (const token of queryTokens) {
    if (title.includes(token)) score += 3;
  }

  const body = normalize(chunk.text);
  for (const token of queryTokens) {
    if (body.includes(token)) score += 0.5;
  }

  return score;
}

/**
 * Returns the chunks most relevant to this question.
 *
 * `history` carries the previous turns so a follow-up like "tell me more" or
 * "why did you do that" still retrieves the subject being discussed rather
 * than scoring against two words with no content.
 */
export function retrieveChunks(question, history = []) {
  const recent = history
    .slice(-2)
    .map((m) => m.content || "")
    .join(" ");

  // The question dominates; recent turns only break ties on vague follow-ups.
  const query = normalize(`${question} ${question} ${recent}`);
  const queryTokens = tokenize(`${question} ${question} ${recent}`);

  const ranked = KNOWLEDGE_CHUNKS.map((chunk) => ({
    chunk,
    score: scoreChunk(chunk, query, queryTokens),
  }))
    .filter((entry) => entry.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_CHUNKS);

  /* Nothing matched — a greeting, or something off-topic. Identity plus the
     site map is the right fallback: enough to answer "who are you" and to
     steer the visitor, without pretending to cover the question. */
  if (ranked.length === 0) {
    return KNOWLEDGE_CHUNKS.filter((c) => c.id === "identity" || c.id === "site-pages");
  }

  return ranked.map((entry) => entry.chunk);
}

/** Formats the retrieved chunks for the system prompt. */
export function formatChunks(chunks) {
  return chunks
    .map((chunk) => {
      const route = chunk.route ? `\n(page: ${chunk.route})` : "";
      return `## ${chunk.title}${route}\n${chunk.text.trim()}`;
    })
    .join("\n\n");
}

/** Convenience: retrieve and format in one step. */
export function buildKnowledgeFor(question, history = []) {
  return formatChunks(retrieveChunks(question, history));
}

/* ──────────────────────────────────────────────────────────────────────────
   FAQ matching — verified answers for the questions asked most often.
   ────────────────────────────────────────────────────────────────────────── */

import {
  FAQ_ENTRIES,
  SPECIFIC_DETAIL_GUARD,
  FOLLOWUP_GUARD,
} from "../data/assistantFaq.js";

/**
 * Returns a hand-written answer when the question is clearly one of the
 * common ones, otherwise null so the question goes to the model.
 *
 * Two guards matter as much as the matching itself:
 *  - a question naming something specific ("how does the proctoring work")
 *    must reach the model even though it contains "how does";
 *  - a follow-up ("tell me more", "why") means nothing on its own and
 *    depends on the previous turn, so it is never answered from here.
 *
 * Erring toward the model is the safe failure: a slightly varied correct
 * answer beats a canned answer to a question nobody asked.
 */
export function matchFaq(question, history = []) {
  const text = String(question || "").trim();
  if (!text) return null;

  if (FOLLOWUP_GUARD.test(text)) return null;
  if (SPECIFIC_DETAIL_GUARD.test(text)) return null;

  // Mid-conversation, a short question usually refers to what came before.
  if (history.length > 0 && text.split(/\s+/).length <= 3) return null;

  for (const entry of FAQ_ENTRIES) {
    if (entry.patterns.some((pattern) => pattern.test(text))) {
      /* A verified answer is right the first time it is asked. Asked AGAIN in
         the same conversation, repeating the identical sentence sounds like a
         recording — so the second time goes to the model, which will say the
         same facts in fresh words. */
      const alreadyUsed = history.some(
        (m) => m.role === "assistant" && m.content === entry.en
      );
      return alreadyUsed ? null : entry;
    }
  }
  return null;
}

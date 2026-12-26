/**
 * POST /api/assistant — portfolio voice assistant.
 *
 * Runs server-side so OPENAI_API_KEY never reaches the browser. The frontend
 * is a static bundle; anything it holds is readable in devtools, so the key
 * lives only in the Vercel environment (and .env.local for local dev).
 *
 * Streams plain text chunks back so the client can start speaking the first
 * sentence while the rest is still generating.
 */

import { rejected, readJson, getApiKey } from "./_guard.js";

const MODEL = "gpt-4o-mini";
const MAX_QUESTION_CHARS = 500;
const MAX_HISTORY_TURNS = 6;
/* Length is enforced here, not by instruction. Asked to keep to six
   sentences the model still produced eleven, so the ceiling does the work:
   ~230 tokens is five or six spoken sentences, about forty seconds.
   Truncation is safe because the client trims any unfinished trailing
   sentence before speaking (see dropIncompleteTail), so a capped reply ends
   on a complete thought rather than mid-word.
   Telugu costs more tokens per character, hence the headroom over English. */
const MAX_TOKENS = 230;



export default async function handler(req, res) {
  if (rejected(req, res, { route: "assistant", max: 20 })) return;
  const apiKey = getApiKey();

  let payload;
  try {
    payload = await readJson(req);
  } catch (err) {
    res.statusCode = err?.tooLarge ? 413 : 400;
    return res.end(
      JSON.stringify({ error: err?.tooLarge ? "Request too large." : "Invalid request body." })
    );
  }

  const question = String(payload.question || "").slice(0, MAX_QUESTION_CHARS).trim();
  if (!question) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: "No question provided." }));
  }

  const persona = String(payload.persona || "");
  const knowledge = String(payload.knowledge || "");
  const language = payload.language === "te" ? "te" : "en";

  const history = Array.isArray(payload.history)
    ? payload.history
        .slice(-MAX_HISTORY_TURNS)
        .filter((m) => m && (m.role === "user" || m.role === "assistant"))
        .map((m) => ({ role: m.role, content: String(m.content || "").slice(0, 600) }))
    : [];

  const systemPrompt = [
    persona,
    language === "te"
      ? "The visitor is using Telugu. Reply in natural conversational Telugu unless they switch."
      : "The visitor is using English. Reply in English unless they switch.",
    "--- KNOWLEDGE ---",
    knowledge,
  ].join("\n\n");

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        temperature: 0.4,
        max_tokens: MAX_TOKENS,
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: question },
        ],
      }),
    });

    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => "");
      // Never echo the upstream body to the client — it can carry key hints.
      console.error("OpenAI upstream error", upstream.status, detail.slice(0, 400));
      res.statusCode = 502;
      return res.end(JSON.stringify({ error: "The assistant is unavailable right now." }));
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Accel-Buffering", "no");

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        try {
          const token = JSON.parse(data)?.choices?.[0]?.delta?.content;
          if (token) res.write(token);
        } catch {
          /* partial JSON across chunk boundary — picked up on the next pass */
        }
      }
    }

    return res.end();
  } catch (err) {
    console.error("Assistant handler failed", err);
    if (!res.headersSent) {
      res.statusCode = 500;
      return res.end(JSON.stringify({ error: "The assistant is unavailable right now." }));
    }
    return res.end();
  }
}

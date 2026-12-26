/**
 * POST /api/transcribe — speech to text with automatic language detection.
 *
 * Runs server-side for two reasons: OPENAI_API_KEY must never reach the
 * browser, and Whisper auto-detects the spoken language. The browser's own
 * SpeechRecognition needs the language fixed before listening starts, which
 * cannot work when a visitor may speak either Telugu or English unannounced.
 *
 * Accepts raw audio bytes with the real MIME type in Content-Type.
 */

import { rejected, getApiKey } from "./_guard.js";

/* gpt-4o-mini-transcribe over whisper-1: measured on this project's own audio
   it is ~3.4x faster on English (878ms vs 2954ms) and ~2.7x faster on Telugu,
   and it transcribes Telugu correctly in Telugu script where whisper-1
   returned garbled Devanagari. It has no language field, so the language is
   taken from the script instead — see detectLanguage below. */
const MODEL = "gpt-4o-mini-transcribe";

/* Biases the transcriber toward names it would otherwise mangle. */
const VOCAB_HINT =
  "Bhagavan, Data Valley, Vijayawada, DV Labs, DHEERGAYUSH, CareerOS, VERITAS, " +
  "PBR VITS, Kavali, prompt engineering, generative AI.";

const TELUGU_SCRIPT = /[\u0C00-\u0C7F]/;

/* gpt-4o transcription models occasionally emit internal sentinel tokens such
   as <|audio_sentinel|> or <|vq_image_123|> inline with the text. They must be
   stripped before the text reaches the model or the voice. */
function sanitize(raw) {
  return String(raw || "")
    .replace(/<\|[^|]*\|>/g, "")   // sentinel tokens
    .replace(/\uFFFD/g, "")        // replacement chars left by the cut
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Telugu script present => answer in Telugu. Latin-script Telugu (Tanglish)
 *  falls through to English here; the assistant's persona still mirrors the
 *  visitor's language, so the spoken reply follows them either way. */
function detectLanguage(text) {
  return TELUGU_SCRIPT.test(text) ? "te" : "en";
}

const MAX_AUDIO_BYTES = 8 * 1024 * 1024; // ~8 MB, far beyond a spoken question

function readAudio(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_AUDIO_BYTES) {
        reject(new Error("audio too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function extensionFor(mime = "") {
  if (mime.includes("webm")) return "webm";
  if (mime.includes("ogg")) return "ogg";
  if (mime.includes("mp4") || mime.includes("m4a")) return "mp4";
  if (mime.includes("wav")) return "wav";
  if (mime.includes("mpeg") || mime.includes("mp3")) return "mp3";
  return "webm";
}

export default async function handler(req, res) {
  if (rejected(req, res, { route: "transcribe", max: 20 })) return;
  const apiKey = getApiKey();

  let audio;
  try {
    audio = await readAudio(req);
  } catch {
    res.statusCode = 413;
    return res.end(JSON.stringify({ error: "Audio too large." }));
  }

  if (!audio?.length) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: "No audio received." }));
  }

  const mime = req.headers["content-type"] || "audio/webm";

  try {
    const form = new FormData();
    form.append("file", new Blob([audio], { type: mime }), `speech.${extensionFor(mime)}`);
    form.append("model", MODEL);
    form.append("response_format", "json");
    form.append("prompt", VOCAB_HINT);

    const upstream = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form,
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      console.error("Transcription upstream error", upstream.status, detail.slice(0, 400));
      res.statusCode = 502;
      return res.end(JSON.stringify({ error: "Could not transcribe audio." }));
    }

    const data = await upstream.json();
    const text = sanitize(data.text);
    const language = detectLanguage(text);

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ text, language }));
  } catch (err) {
    console.error("Transcribe handler failed", err);
    res.statusCode = 500;
    return res.end(JSON.stringify({ error: "Could not transcribe audio." }));
  }
}

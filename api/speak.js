/**
 * POST /api/speak — spoken reply audio.
 *
 * Replaces the browser's SpeechSynthesis, which gives a different voice on
 * every device and usually has no Telugu voice installed at all.
 *
 * Model/voice chosen by measurement, not preference: Telugu speech was
 * generated with each candidate and transcribed back to compare against the
 * source text.
 *   gpt-4o-mini-tts + shimmer → returned in correct Telugu script, closest
 *                               match to the original, and fastest (~1.4s)
 *   nova / coral              → same model, but slipped v→b on place names
 *   tts-1 (any voice)         → unusable for Telugu ("Gaban bijevarina")
 */

import { rejected, readJson, getApiKey } from "./_guard.js";

const MODEL = "gpt-4o-mini-tts";
const VOICE = "shimmer"; // female, warm, handles Telugu and English
const MAX_TEXT_CHARS = 700;



export default async function handler(req, res) {
  // a reply is several sentences, each its own call, so this cap is higher
  if (rejected(req, res, { route: "speak", max: 60 })) return;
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

  const text = String(payload.text || "").slice(0, MAX_TEXT_CHARS).trim();
  if (!text) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: "No text provided." }));
  }

  const telugu = payload.language === "te";
  /* The opening clause is what the visitor waits on, and voice-styling
     instructions measurably add ~300ms. It is a few words long, so prosody
     barely shows — skip them there and keep them for the rest of the reply. */
  const opener = payload.opener === true;

  try {
    const upstream = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        voice: VOICE,
        input: text,
        response_format: "mp3",
        speed: 1.0,
        ...(opener
          ? {}
          : {
              instructions: telugu
                ? "Speak natural conversational Telugu. Warm, friendly and clear, like a helpful assistant introducing someone's work. Pronounce Indian place names and proper nouns accurately."
                : "Speak warm, friendly, confident Indian English. Clear and unhurried, like a helpful assistant introducing someone's work.",
            }),
      }),
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      console.error("TTS upstream error", upstream.status, detail.slice(0, 400));
      res.statusCode = 502;
      return res.end(JSON.stringify({ error: "Could not generate speech." }));
    }

    const audio = Buffer.from(await upstream.arrayBuffer());
    res.statusCode = 200;
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", audio.length);
    res.setHeader("Cache-Control", "no-store");
    return res.end(audio);
  } catch (err) {
    console.error("Speak handler failed", err);
    res.statusCode = 500;
    return res.end(JSON.stringify({ error: "Could not generate speech." }));
  }
}

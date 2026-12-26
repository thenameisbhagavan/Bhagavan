/**
 * VoiceAssistant — a single floating control, no panel.
 *
 * The button IS the interface. It morphs between states:
 *   bot icon   → idle / speaking a reply
 *   microphone → listening for the visitor's question
 *   spinner    → transcribing or thinking
 *
 * Flow:
 *   tap bot  → greeting is spoken → mic opens by itself
 *   speak    → silence ends the turn automatically (no second tap)
 *   reply    → spoken aloud, button returns to the bot icon
 *   tap again→ straight to the mic; the greeting only happens once
 *
 * Language is detected from the audio by Whisper, so a visitor can speak
 * Telugu or English without choosing anything first, and the reply follows
 * whichever they used.
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { m as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mic } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ASSISTANT_PERSONA } from "../data/assistantKnowledge";
import { ASSISTANT_ROUTES } from "../data/assistantChunks";
import { buildKnowledgeFor, matchFaq } from "../lib/assistantRetrieval";
import botIcon from "../assets/voice-bot-icon.png";
import "../styles/VoiceAssistant.css";

const EASE = [0.16, 1, 0.3, 1];

/* Hands-free turn taking */
/* The model marks a page move as [[go:/work]] at the end of its reply. The
   marker is stripped before anything is spoken, and the route is checked
   against ASSISTANT_ROUTES — a model-invented path would land on the 404
   page, so the list is enforced here rather than trusted upstream. */
const NAV_MARKER = /\[\[go:\s*([^\]]+?)\s*\]\]/g;

/**
 * Drops a trailing fragment that has no sentence ending.
 *
 * If the model is ever cut short — by the token ceiling, a dropped
 * connection, or an upstream error — the last thing in the buffer is half a
 * sentence. Speaking it means the voice stops mid-word, which sounds broken.
 * Better to end cleanly on the last complete thought. Only trims when there
 * IS a complete sentence to fall back to, so a short reply is never silenced.
 */
function dropIncompleteTail(text) {
  const trimmed = text.trim();
  if (!trimmed || /[.!?।]["')\]]?$/.test(trimmed)) return trimmed;
  const lastEnd = Math.max(
    trimmed.lastIndexOf("."),
    trimmed.lastIndexOf("!"),
    trimmed.lastIndexOf("?"),
    trimmed.lastIndexOf("\u0964")
  );
  return lastEnd > 20 ? trimmed.slice(0, lastEnd + 1) : trimmed;
}

/** True when the microphone is already allowed, so opening it raises no
 *  dialog. Not all browsers expose the microphone permission; when the query
 *  is unsupported we assume NOT granted, which is the safe order — the
 *  greeting finishes before anything can interrupt it. */
async function micAlreadyGranted() {
  try {
    const status = await navigator.permissions?.query({ name: "microphone" });
    return status?.state === "granted";
  } catch {
    return false;
  }
}

/** True when the visitor asked to be taken somewhere, rather than just asking
 *  a question that happens to relate to a page. */
function wantsToGo(text) {
  return /\b(show|open|take|go\s*to|navigate|see|visit|view)\b/i.test(text) ||
    /చూపించు|తెరవ|వెళ్ళ/.test(text);
}

function extractRoute(text) {
  let route = null;
  const stripped = text.replace(NAV_MARKER, (_, path) => {
    const clean = path.trim();
    if (!route && ASSISTANT_ROUTES.includes(clean)) route = clean;
    return "";
  });
  return { stripped: stripped.replace(/\s{2,}/g, " ").trim(), route };
}

const SILENCE_MS = 900;         // quiet long enough to mean "they're done"
const MAX_RECORD_MS = 15000;    // hard stop so a hot mic can't run away
const NO_SPEECH_MS = 6000;      // nothing heard at all: stop and say so
const MIN_SPEECH_MS = 400;      // ignore stray taps and clicks
/* A fixed threshold fails on quiet microphones — a laptop mic across a desk
   can sit below it entirely, so nothing ever registers as speech and the turn
   ends with no audio. Instead the first moments are used to measure the
   room, and the speech threshold is set well above that floor. */
const NOISE_SAMPLE_MS = 350;   // listen to the room before judging
const SPEECH_OVER_NOISE = 2.4; // speech must be this much louder than the room
const MIN_SPEECH_RMS = 0.004;  // absolute floor, for a very quiet mic
const MAX_SPEECH_RMS = 0.05;   // never demand more than this, however loud

const GREETING = {
  en: "Hi, I'm Bhagavan. Ask me about my work.",
  te: "నమస్తే, నేను భగవాన్. నా పని గురించి అడగండి.",
};

const ERRORS = {
  mic: "Microphone access is blocked. Allow it in your browser to talk to me.",
  unsupported: "Voice isn't supported in this browser. Try Chrome, Edge or Safari.",
  heard: "I didn't catch that — tap and try again.",
  tooQuiet: "I couldn't hear anything. Check your microphone, then tap and speak.",
  failed: "Something went wrong. Tap to try again.",
};

export default function VoiceAssistant() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();

  // idle | greeting | listening | thinking | answering
  const [stage, setStage] = useState("idle");
  const [greeted, setGreeted] = useState(false);
  const [toast, setToast] = useState("");
  const [level, setLevel] = useState(0); // 0..1 mic loudness, drives the rings

  const mediaRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(0);
  const timersRef = useRef({ silence: 0, max: 0 });
  const startedAtRef = useRef(0);
  const historyRef = useRef([]);
  const abortRef = useRef(null);
  const stageRef = useRef("idle");
  const greetingAudioRef = useRef(null);
  const warmStreamRef = useRef(null);
  const warmedRef = useRef(false);
  const heardSpeechRef = useRef(false);
  const playbackRef = useRef(Promise.resolve());
  const currentAudioRef = useRef(null);
  const unlockedRef = useRef(false);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  /* Browsers only allow audio after a user gesture. The first tap primes a
     silent element so every later reply can play without being blocked. */
  const unlockAudio = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    try {
      const primer = new Audio(
        "data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA"
      );
      primer.volume = 0;
      primer.play().catch(() => {});
    } catch {
      /* nothing to prime */
    }
  }, []);

  /* Boot the serverless functions and open the TLS connection ahead of time.
     An empty POST is rejected by the guard BEFORE it reaches OpenAI, so this
     warms the whole path — DNS, TLS, cold lambda — without spending anything.
     On a cold Vercel instance this is worth a second or more on the first
     question. */
  const warmEndpoints = useCallback(() => {
    if (warmedRef.current) return;
    warmedRef.current = true;
    for (const route of ["/api/assistant", "/api/transcribe", "/api/speak"]) {
      fetch(route, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })
        .catch(() => {});
    }
  }, []);

  /* The greeting text is fixed, so its audio is fetched once while the page
     is idle. Generating it on the click added seconds before the mic opened,
     which read as the assistant ignoring you. */
  useEffect(() => {
    let cancelled = false;
    const warm = () => {
      fetch("/api/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: GREETING.en, language: "en" }),
      })
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          if (!cancelled && blob) greetingAudioRef.current = URL.createObjectURL(blob);
        })
        .catch(() => {});
    };
    const id = window.setTimeout(() => {
      warm();
      warmEndpoints();
    }, 1500);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      if (greetingAudioRef.current) URL.revokeObjectURL(greetingAudioRef.current);
    };
  }, [warmEndpoints]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(timersRef.current.toast);
    timersRef.current.toast = window.setTimeout(() => setToast(""), 4200);
  }, []);

  /* ── speaking ───────────────────────────────────────────────────────── */
  /**
   * One consistent female voice for every visitor, in Telugu or English.
   * The audio for a sentence is requested the moment that sentence is ready,
   * while the previous one is still playing, so generation overlaps playback
   * instead of stacking up behind it.
   */
  const speak = useCallback((text, lang = "en", opener = false) => {
    const line = text?.trim();
    if (!line) return playbackRef.current;

    const audioReady = fetch("/api/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: line, language: lang, opener }),
    })
      .then((res) => (res.ok ? res.blob() : null))
      .catch(() => null);

    playbackRef.current = playbackRef.current
      .then(async () => {
        const blob = await audioReady;
        if (!blob || stageRef.current === "idle") return;
        const url = URL.createObjectURL(blob);
        try {
          await new Promise((resolve) => {
            const audio = new Audio(url);
            currentAudioRef.current = audio;
            audio.onended = resolve;
            audio.onerror = resolve;
            audio.play().catch(resolve);
          });
        } finally {
          currentAudioRef.current = null;
          URL.revokeObjectURL(url);
        }
      })
      .catch(() => {});

    return playbackRef.current;
  }, []);

  /** Plays an already-fetched clip, queued behind anything still speaking. */
  const playUrl = useCallback((url) => {
    playbackRef.current = playbackRef.current
      .then(
        () =>
          new Promise((resolve) => {
            const audio = new Audio(url);
            currentAudioRef.current = audio;
            audio.onended = resolve;
            audio.onerror = resolve;
            audio.play().catch(resolve);
          })
      )
      .catch(() => {})
      .finally(() => {
        currentAudioRef.current = null;
      });
    return playbackRef.current;
  }, []);

  const stopSpeaking = useCallback(() => {
    const audio = currentAudioRef.current;
    if (audio) {
      audio.pause();
      audio.src = "";
      currentAudioRef.current = null;
    }
    playbackRef.current = Promise.resolve();
  }, []);

  /* ── teardown ───────────────────────────────────────────────────────── */
  const cleanupAudio = useCallback(() => {
    warmStreamRef.current?.getTracks().forEach((track) => track.stop());
    warmStreamRef.current = null;
    cancelAnimationFrame(rafRef.current);
    window.clearTimeout(timersRef.current.silence);
    window.clearTimeout(timersRef.current.max);
    window.clearTimeout(timersRef.current.noSpeech);
    try {
      mediaRef.current?.state === "recording" && mediaRef.current.stop();
    } catch {
      /* already stopped */
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setLevel(0);
  }, []);

  const reset = useCallback(() => {
    setStage("idle");
    stageRef.current = "idle";
    stopSpeaking();
    abortRef.current?.abort();
    abortRef.current = null;
    cleanupAudio();
  }, [cleanupAudio, stopSpeaking]);

  useEffect(() => () => reset(), [reset]);

  /* The orb owns the bottom-right corner, but it only renders on the home
     page. Flag the document so the scroll elevator can step above it here and
     keep its own corner everywhere else. */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-voice-orb");
    return () => root.classList.remove("has-voice-orb");
  }, []);

  /* ── answering ──────────────────────────────────────────────────────── */
  const answer = useCallback(
    async (question, lang) => {
      setStage("answering");

      /* The questions asked most often have verified answers written by hand.
         Returning one costs no model call, so it is correct every time and
         arrives immediately — the model only sees the long tail. */
      const faq = matchFaq(question, historyRef.current);
      if (faq) {
        const text = lang === "te" ? faq.te : faq.en;
        historyRef.current = [
          ...historyRef.current,
          { role: "user", content: question },
          { role: "assistant", content: text },
        ].slice(-6);

        if (faq.route && faq.route !== window.location.pathname && wantsToGo(question)) {
          window.setTimeout(() => navigate(faq.route), 600);
        }

        await speak(text, lang, true);
        setStage("idle");
        stageRef.current = "idle";
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            question,
            language: lang,
            persona: ASSISTANT_PERSONA,
            /* Only the chunks relevant to THIS question. Sending the whole
               knowledge base made every answer gravitate to the same opening
               facts, which is what made them feel repetitive. */
            knowledge: buildKnowledgeFor(question, historyRef.current),
            history: historyRef.current.slice(-6),
          }),
        });
        if (!res.ok || !res.body) throw new Error("assistant failed");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let full = "";
        let pending = "";
        let spokenAny = false;
        let pendingHold = "";
        const queue = [];

        // Speak each finished sentence while the rest still streams in.
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          full += chunk;
          pending += chunk;

          /* Generating audio costs roughly a second per sentence, so the
             FIRST chunk is cut at the earliest natural pause — a clause break
             will do — to get the voice started. Later chunks use whole
             sentences, which sound better and are generated while the
             previous one is still playing. */
          // never let a partial marker reach the voice
          if (pending.includes("[[")) {
            const cut = pending.indexOf("[[");
            if (cut === 0) continue;
            pendingHold = pending.slice(cut);
            pending = pending.slice(0, cut);
          }

          const boundary = spokenAny
            ? /^[\s\S]*?[.!?।]["')\]]?\s/
            : /^[\s\S]{14,}?[,;:।.!?]\s/;

          let match = pending.match(boundary);
          while (match) {
            queue.push(match[0]);
            pending = pending.slice(match[0].length);
            match = pending.match(
              spokenAny || queue.length
                ? /^[\s\S]*?[.!?।]["')\]]?\s/
                : /^[\s\S]{14,}?[,;:।.!?]\s/
            );
          }
          if (queue.length) {
            const isOpener = !spokenAny;
            spokenAny = true;
            const next = queue.shift();
            speak(next, lang, isOpener);
          }
        }
        const tail = extractRoute(dropIncompleteTail(pending + pendingHold));
        for (const sentence of queue) speak(sentence, lang);
        if (tail.stripped) speak(tail.stripped, lang);

        // move the page as the closing words play, not after a silence
        const { route } = extractRoute(full);
        if (route && route !== window.location.pathname) {
          window.setTimeout(() => navigate(route), 600);
        }

        await playbackRef.current; // wait for the whole reply to finish playing

        historyRef.current = [
          ...historyRef.current,
          { role: "user", content: question },
          { role: "assistant", content: full },
        ].slice(-6);

        setStage("idle");
      } catch (err) {
        if (err.name !== "AbortError") {
          showToast(ERRORS.failed);
          setStage("idle");
        }
      } finally {
        abortRef.current = null;
      }
    },
    [speak, showToast, navigate]
  );

  /* ── listening ──────────────────────────────────────────────────────── */
  const finishTurn = useCallback(async () => {
    cancelAnimationFrame(rafRef.current);
    window.clearTimeout(timersRef.current.silence);
    window.clearTimeout(timersRef.current.max);
    window.clearTimeout(timersRef.current.noSpeech);

    const recorder = mediaRef.current;
    if (!recorder || recorder.state !== "recording") return;

    const spokeFor = Date.now() - startedAtRef.current;
    recorder.stop();

    if (spokeFor < MIN_SPEECH_MS) {
      cleanupAudio();
      showToast(ERRORS.tooQuiet);
      setStage("idle");
      stageRef.current = "idle";
    }
  }, [cleanupAudio, showToast]);

  const listen = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      showToast(ERRORS.unsupported);
      setStage("idle");
      return;
    }

    let stream = warmStreamRef.current;
    warmStreamRef.current = null;

    // a warmed stream can be stale if the turn was cancelled; fall back
    if (!stream || !stream.getAudioTracks().some((t) => t.readyState === "live")) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      } catch {
        showToast(ERRORS.mic);
        setStage("idle");
        stageRef.current = "idle";
        return;
      }
    }

    streamRef.current = stream;
    chunksRef.current = [];
    startedAtRef.current = Date.now();

    const mimeType = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4",
      "audio/ogg;codecs=opus",
    ].find((type) => MediaRecorder.isTypeSupported?.(type)) || "";

    let recorder;
    try {
      recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    } catch {
      stream.getTracks().forEach((track) => track.stop());
      showToast(ERRORS.mic);
      setStage("idle");
      stageRef.current = "idle";
      return;
    }
    mediaRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data?.size) chunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: mimeType || "audio/webm" });
      cleanupAudio();

      // Returning to idle without a word is indistinguishable from the thing
      // being broken. Always say something.
      if (blob.size < 1200) {
        showToast(ERRORS.tooQuiet);
        setStage("idle");
        stageRef.current = "idle";
        return;
      }

      setStage("thinking");
      try {
        const res = await fetch("/api/transcribe", {
          method: "POST",
          headers: { "Content-Type": blob.type || "audio/webm" },
          body: blob,
        });
        if (!res.ok) throw new Error("transcribe failed");
        const { text, language } = await res.json();
        if (!text?.trim()) {
          showToast(ERRORS.heard);
          setStage("idle");
          stageRef.current = "idle";
          return;
        }
        await answer(text.trim(), language === "te" ? "te" : "en");
      } catch {
        showToast(ERRORS.failed);
        setStage("idle");
      }
    };

    // Loudness meter: drives the rings and decides when the visitor has stopped.
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const buffer = new Float32Array(analyser.fftSize);

      // Measure the room first, then set the bar relative to it.
      const startedMeasuring = Date.now();
      let noiseFloor = 0;
      let noiseSamples = 0;
      let threshold = MIN_SPEECH_RMS;

      const tick = () => {
        analyser.getFloatTimeDomainData(buffer);
        let sum = 0;
        for (let i = 0; i < buffer.length; i += 1) sum += buffer[i] * buffer[i];
        const rms = Math.sqrt(sum / buffer.length);

        const calibrating = Date.now() - startedMeasuring < NOISE_SAMPLE_MS;
        if (calibrating) {
          noiseFloor += rms;
          noiseSamples += 1;
          threshold = Math.min(
            MAX_SPEECH_RMS,
            Math.max(MIN_SPEECH_RMS, (noiseFloor / noiseSamples) * SPEECH_OVER_NOISE)
          );
        }

        // show the level relative to the bar, so a quiet mic still animates
        setLevel(Math.min(1, rms / Math.max(threshold, 0.001) / 3));

        if (!calibrating && rms > threshold) {
          heardSpeechRef.current = true;
          /* Speech right now: push the end-of-turn deadline out. This timer is
             reset on every frame while they talk, which is correct — it only
             elapses once they actually stop. */
          window.clearTimeout(timersRef.current.silence);
          timersRef.current.silence = window.setTimeout(finishTurn, SILENCE_MS);
        }
        /* Deliberately NO else-branch resetting a timer here. An earlier
           version restarted a "nobody has spoken yet" countdown on every
           frame, so it could never elapse and a quiet microphone left the
           turn open until the 15s hard stop — which looks exactly like the
           assistant ignoring you. That wait is now a single timer, set once
           when listening begins (see NO_SPEECH_MS below). */
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      /* no meter available — the max-duration timer still ends the turn */
    }

    /* If nothing crosses the speech threshold at all — mic muted, wrong input
       device, hardware too quiet — give up quickly and SAY so, rather than
       holding the turn open. */
    heardSpeechRef.current = false;
    timersRef.current.noSpeech = window.setTimeout(() => {
      // only when NOTHING has registered — a long question must not be cut off
      if (stageRef.current === "listening" && !heardSpeechRef.current) finishTurn();
    }, NO_SPEECH_MS);

    timersRef.current.max = window.setTimeout(finishTurn, MAX_RECORD_MS);
    try {
      recorder.start();
    } catch {
      cleanupAudio();
      showToast(ERRORS.mic);
      setStage("idle");
      stageRef.current = "idle";
      return;
    }
    setStage("listening");
    stageRef.current = "listening";
  }, [answer, cleanupAudio, finishTurn, showToast]);

  /* ── the single tap handler ─────────────────────────────────────────── */
  const handleTap = useCallback(async () => {
    unlockAudio();
    warmEndpoints();
    const current = stageRef.current;

    if (current === "listening") return finishTurn();
    if (current === "greeting") {
      // skip the introduction and go straight to the question
      stopSpeaking();
      return listen();
    }
    if (current === "thinking" || current === "answering") return reset();

    if (!greeted) {
      setStage("greeting");
      stageRef.current = "greeting";
      setGreeted(true);

      /* Microphone timing, which decides whether the greeting survives.
         Opening the mic shows Chrome's permission dialog on a first visit,
         and that dialog interrupts whatever is playing — so asking for it
         during the greeting cut the greeting off AND left the visitor
         talking into a mic that was never recording.

         So: if permission is already granted, open it alongside the greeting
         (no dialog, no interruption, and recording starts the instant the
         greeting ends). If it is not granted yet, let the greeting finish
         first and ask afterwards. */
      const alreadyGranted = await micAlreadyGranted();

      const openMic = () =>
        navigator.mediaDevices?.getUserMedia
          ? navigator.mediaDevices
              .getUserMedia({
                audio: {
                  echoCancellation: true,
                  noiseSuppression: true,
                  autoGainControl: true,
                },
              })
              .then((stream) => {
                warmStreamRef.current = stream;
                return true;
              })
              .catch(() => false)
          : Promise.resolve(false);

      const greeting = greetingAudioRef.current
        ? playUrl(greetingAudioRef.current)
        : speak(GREETING.en, "en");

      let micOk;
      if (alreadyGranted) {
        [, micOk] = await Promise.all([greeting, openMic()]);
      } else {
        await greeting;          // greeting plays clean, undisturbed
        if (stageRef.current !== "greeting") return;
        micOk = await openMic(); // then the dialog, with nothing to interrupt
      }

      if (stageRef.current !== "greeting") return;
      if (!micOk) {
        showToast(ERRORS.mic);
        setStage("idle");
        stageRef.current = "idle";
        return;
      }
      listen();
      return;
    }
    listen();
  }, [
    greeted,
    speak,
    playUrl,
    listen,
    finishTurn,
    reset,
    unlockAudio,
    showToast,
    stopSpeaking,
    warmEndpoints,
  ]);

  const busy = stage === "thinking" || stage === "answering";
  const labels = {
    idle: greeted ? "Ask a question" : "Talk to Bhagavan",
    greeting: "Introducing",
    listening: "Listening — speak now",
    thinking: "Thinking",
    answering: "Answering",
  };

  return (
    <>
      <div className="va-dock">
      <Motion.button
        type="button"
        className={`va-orb stage-${stage}`}
        onClick={handleTap}
        aria-label={labels[stage]}
        initial={{ opacity: 0, scale: 0.8, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 1.1 }}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
        style={
          stage === "listening" && !reduce
            ? { "--va-level": level.toFixed(3) }
            : undefined
        }
      >
        <span className="va-orb-halo" aria-hidden="true" />

        {stage === "listening" && (
          <span className="va-orb-rings" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {stage === "listening" ? (
            <Motion.span
              key="mic"
              className="va-orb-face va-orb-mic"
              initial={{ opacity: 0, scale: 0.6, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 18 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <Mic size={26} strokeWidth={2.2} />
            </Motion.span>
          ) : (
            <Motion.img
              key="bot"
              src={botIcon}
              alt=""
              className="va-orb-face va-orb-bot"
              width="256"
              height="256"
              initial={{ opacity: 0, scale: 0.6, rotate: 18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: -18 }}
              transition={{ duration: 0.2, ease: EASE }}
            />
          )}
        </AnimatePresence>

        {busy && <span className="va-orb-spinner" aria-hidden="true" />}
        {stage === "idle" && !greeted && <span className="va-orb-ping" aria-hidden="true" />}
      </Motion.button>

      {/* Tells visitors what the orb is, so it doesn't read as decoration */}
      <Motion.span
        className="va-dock-label"
        aria-hidden="true"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 1.35 }}
      >
        AI Virtual Avatar
      </Motion.span>
      </div>

      {/* Screen-reader state, and the only visible text — errors the visitor
          must act on (a blocked mic is otherwise completely silent). */}
      <span className="va-sr" role="status" aria-live="polite">
        {labels[stage]}
      </span>

      <AnimatePresence>
        {toast && (
          <Motion.p
            className="va-toast"
            role="alert"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {toast}
          </Motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

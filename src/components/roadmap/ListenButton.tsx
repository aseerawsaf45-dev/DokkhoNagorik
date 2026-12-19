"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Pause, Volume2 } from "lucide-react";

type State = "idle" | "loading" | "playing";

/**
 * Plays a topic aloud. Uses the site's ElevenLabs voice when `src` is given and the server has it
 * set up; otherwise falls back to the voice built into the learner's browser or phone.
 */
export function ListenButton({ text, src }: { text: string; src?: string }) {
  const [state, setState] = useState<State>("idle");
  const audio = useRef<HTMLAudioElement | null>(null);

  const stop = () => {
    audio.current?.pause();
    audio.current = null;
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setState("idle");
  };

  // Stop when the topic changes or the panel closes.
  useEffect(() => stop, [text]);

  const speakInBrowser = () => {
    if (typeof speechSynthesis === "undefined") return setState("idle");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en";
    u.rate = 0.95;
    u.onend = () => setState("idle");
    u.onerror = () => setState("idle");
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    setState("playing");
  };

  const play = async () => {
    if (state !== "idle") return stop();
    if (!src) return speakInBrowser();
    setState("loading");
    const a = new Audio(src);
    audio.current = a;
    a.onended = () => setState("idle");
    try {
      await a.play();
      if (audio.current === a) setState("playing");
    } catch {
      if (audio.current === a) {
        audio.current = null;
        speakInBrowser(); // not set up, out of credits or offline: the device's own voice still works
      }
    }
  };

  const label = state === "playing" ? "Stop" : state === "loading" ? "Loading…" : "Listen";
  return (
    <button
      type="button"
      onClick={play}
      aria-label={state === "playing" ? "Stop reading this topic aloud" : "Read this topic aloud"}
      className="press inline-flex h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-[14px] font-semibold text-ink ring-1 ring-inset ring-ink/15 hover:bg-white cursor-pointer"
    >
      {state === "loading" ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
      ) : state === "playing" ? (
        <Pause className="h-4 w-4" aria-hidden />
      ) : (
        <Volume2 className="h-4 w-4" aria-hidden />
      )}
      {label}
    </button>
  );
}

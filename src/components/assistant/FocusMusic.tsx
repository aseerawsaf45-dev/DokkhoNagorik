"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones } from "lucide-react";

const SRC = "/audio/focus-flow.mp3";
const TARGET_VOLUME = 0.35;
const FADE_MS = 600;

/**
 * Focus music: one looping track, off by default (browsers only allow audio after a click).
 * Lives in the root layout, so it keeps playing across page navigation.
 */
export function FocusMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(SRC);
      a.loop = true;
      a.preload = "none";
      a.volume = 0;
      a.addEventListener("error", () => {
        setFailed(true);
        setPlaying(false);
      });
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const fadeTo = (target: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = a.volume;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / FADE_MS);
      a.volume = from + (target - from) * p;
      if (p < 1) fadeRef.current = requestAnimationFrame(step);
      else {
        fadeRef.current = null;
        done?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  };

  const turnOn = async () => {
    const a = getAudio();
    setFailed(false);
    try {
      await a.play();
      setPlaying(true);
      fadeTo(TARGET_VOLUME);
    } catch {
      setFailed(true);
      setPlaying(false);
    }
  };

  const turnOff = () => {
    setPlaying(false);
    fadeTo(0, () => audioRef.current?.pause());
  };

  const toggle = () => (playing ? turnOff() : turnOn());

  // Keyboard media keys and the OS media panel
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    if (playing) {
      ms.metadata = new MediaMetadata({ title: "Seamless Tech Flow", artist: "DokkhoNagorik focus music" });
      ms.playbackState = "playing";
    } else {
      ms.playbackState = "paused";
    }
    ms.setActionHandler("play", () => void turnOn());
    ms.setActionHandler("pause", turnOff);
    return () => {
      ms.setActionHandler("play", null);
      ms.setActionHandler("pause", null);
    };
    // turnOn/turnOff only touch refs and setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  useEffect(
    () => () => {
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
      audioRef.current?.pause();
    },
    []
  );

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label="Focus music"
      title={failed ? "The music couldn't play. Try again." : playing ? "Turn focus music off" : "Turn focus music on"}
      className={`glass-strong glass-button inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3.5 sm:px-4 text-[14.5px] font-semibold cursor-pointer ${
        playing ? "text-paddy-deep" : "text-ink"
      }`}
    >
      {playing ? (
        <span aria-hidden className="eq relative z-[2] inline-flex h-4 w-4 items-end justify-between">
          <span />
          <span />
          <span />
        </span>
      ) : (
        <Headphones className="relative z-[2] h-4.5 w-4.5 text-paddy" strokeWidth={1.75} aria-hidden />
      )}
      <span className="relative z-[2] hidden sm:inline">{failed ? "Music unavailable" : playing ? "Music on" : "Focus music"}</span>
    </button>
  );
}

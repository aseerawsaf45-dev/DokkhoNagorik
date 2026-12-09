"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { getYouTubeId } from "@/components/shared/YouTubeEmbed";
import { INTRO_VIDEO_URL } from "./home";

/** Hero intro video. Loads YouTube only after a click; shows a branded poster until a link is set. */
export function IntroVideo() {
  const id = getYouTubeId(INTRO_VIDEO_URL);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="glass-strong rounded-[32px] p-3">
      <div className="relative z-[2] aspect-video w-full overflow-hidden rounded-[24px] bg-ink">
        {id && playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title="DokkhoNagorik intro video"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            disabled={!id}
            onClick={() => setPlaying(true)}
            aria-label={id ? "Play the intro video" : "Intro video coming soon"}
            className="group absolute inset-0 flex flex-col items-center justify-center text-field enabled:cursor-pointer"
          >
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(28_107_72/0.85),transparent_60%),radial-gradient(circle_at_80%_90%,rgb(242_193_78/0.45),transparent_55%)]"
            />
            <span
              lang="bn"
              aria-hidden
              className="absolute left-6 top-5 font-display type-condensed text-[clamp(40px,6vw,72px)] leading-none font-semibold text-field/15 select-none"
            >
              দক্ষ নাগরিক
            </span>
            <span className="relative grid h-20 w-20 place-items-center rounded-full bg-field text-paddy shadow-lg transition-transform duration-300 group-enabled:group-hover:scale-105">
              <Play className="h-8 w-8 translate-x-0.5" fill="currentColor" aria-hidden />
            </span>
            <span className="relative mt-5 text-[15px] font-medium">
              {id ? "Watch the 90-second intro" : "Intro video coming soon"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import MicroSlats from "./MicroSlats";

/**
 * The hero's moving "sea" (React Bits MicroSlats) in the DokkhoNagorik palette: paddy-green slats that
 * catch haldi light on the crests, over a transparent background so the page's field colour shows through.
 * A mask keeps it faint behind the headline and fuller towards the bottom of the hero.
 */
export function HeroSlats() {
  return (
    <div aria-hidden className="hero-slats pointer-events-none absolute inset-0 -z-0">
      <MicroSlats
        preset="tide"
        color="#1C6B48"
        glintColor="#F2C14E"
        backgroundColor="transparent"
        slatWidth={8}
        slatHeight={22}
        gap={4}
        roundness={1}
        perspective={0.7}
        fog={0.45}
        glint={0.8}
        contrast={1.6}
        interactive
        cursorStrength={0.9}
        cursorSize={56}
        swirl={0.35}
        trail={1.6}
        intro
        introDuration={1.8}
      />
    </div>
  );
}

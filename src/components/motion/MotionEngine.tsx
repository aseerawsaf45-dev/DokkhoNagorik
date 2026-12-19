"use client";

import { useEffect } from "react";

/**
 * One lightweight engine for the whole site, driven by data attributes:
 *   data-reveal            short fade and rise when scrolled into view (stagger with style --i)
 *   data-count="40"        count up when revealed (data-prefix, data-suffix, data-decimals)
 *   data-spine             roadmap progress line fills as its section scrolls past
 * New elements (route changes, filters) are picked up automatically.
 * Revealed elements get a data-in attribute, not a class: React ignores extra attributes when it
 * hydrates, but a changed className would be reported as a hydration mismatch.
 */
export function MotionEngine() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Content is visible by default. Reveal effects switch on only once the observer has reported
    // back, so if it never runs (old browser, throttled tab, script error) nothing stays hidden.

    const counted = new WeakSet<Element>();
    const runCount = (el: HTMLElement) => {
      if (counted.has(el)) return;
      counted.add(el);
      const to = parseFloat(el.dataset.count || "0");
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const fmt = (v: number) =>
        prefix + v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      if (reduce) {
        el.textContent = fmt(to);
        return;
      }
      const start = performance.now();
      const dur = 1600;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(to * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    // Reveal on scroll
    const io = new IntersectionObserver(
      (entries) => {
        // Mark what is already on screen first, then hide the rest for its scroll reveal.
        for (const e of entries) if (e.isIntersecting) e.target.setAttribute("data-in", "");
        if (!reduce) root.classList.add("motion");
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          if (el.dataset.count !== undefined) runCount(el);
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(runCount);
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    let spineEls: HTMLElement[] = [];
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
        if (reduce) el.setAttribute("data-in", "");
        else io.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        if (!counted.has(el) && !el.closest("[data-reveal]")) io.observe(el);
      });
      spineEls = Array.from(document.querySelectorAll<HTMLElement>("[data-spine]"));
      onScroll();
    };

    // Scroll-linked work, batched into one frame
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const amb = document.querySelector<HTMLElement>(".ambient");
      if (!reduce && amb) amb.style.setProperty("--scroll", String(Math.round(window.scrollY)));
      for (const el of spineEls) {
        const host = el.parentElement;
        if (!host) continue;
        const r = host.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
        el.style.setProperty("--spine", p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const mo = new MutationObserver((muts) => {
      if (muts.some((m) => m.addedNodes.length)) scan();
    });

    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    const fine = window.matchMedia("(pointer: fine)").matches;
    let tx = window.innerWidth * 0.7;
    let ty = window.innerHeight * 0.3;
    let lx = tx;
    let ly = ty;
    let lightRaf = 0;
    const lightStep = () => {
      lx += (tx - lx) * 0.06;
      ly += (ty - ly) * 0.06;
      const amb = document.querySelector<HTMLElement>(".ambient");
      amb?.style.setProperty("--lx", `${lx.toFixed(1)}px`);
      amb?.style.setProperty("--ly", `${ly.toFixed(1)}px`);
      lightRaf = Math.abs(tx - lx) + Math.abs(ty - ly) > 0.5 ? requestAnimationFrame(lightStep) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!lightRaf) lightRaf = requestAnimationFrame(lightStep);
    };
    if (fine && !reduce) {
      root.classList.add("has-light");
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointer);
      if (lightRaf) cancelAnimationFrame(lightRaf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

/** Two still light fields behind every page, so the glass has colour to refract. */
/**
 * Background behind every public page: a slow aurora of paddy, haldi and teal light,
 * faint kantha threads being sewn across the page, and a soft light that follows the pointer.
 * Transform/opacity only; frozen for prefers-reduced-motion; hidden for reduced transparency.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient" aria-hidden>
      <div className="ambient-parallax">
        <div className="ambient-orb a" />
        <div className="ambient-orb b" />
        <div className="ambient-orb c" />
      </div>
      <svg className="ambient-threads" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path className="thread t1" d="M-40 640 C 260 520, 420 760, 720 610 S 1180 420, 1490 560" />
        <path className="thread t2" d="M-40 250 C 220 330, 520 150, 820 260 S 1240 380, 1490 220" />
        <path className="thread t3" d="M-40 830 C 360 760, 640 880, 980 790 S 1300 700, 1490 760" />
      </svg>
      <div className="ambient-light" />
    </div>
  );
}

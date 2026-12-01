"use client";

import { useEffect } from "react";

/**
 * One lightweight engine for the whole site, driven by data attributes:
 *   data-reveal            short fade and rise when scrolled into view (stagger with style --i)
 *   data-count="40"        count up when revealed (data-prefix, data-suffix, data-decimals)
 *   data-spine             roadmap progress line fills as its section scrolls past
 * New elements (route changes, filters) are picked up automatically.
 */
export function MotionEngine() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("motion");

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
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count !== undefined) runCount(el);
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(runCount);
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    let spineEls: HTMLElement[] = [];
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        if (reduce) el.classList.add("is-in");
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
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

/** Two still light fields behind every page, so the glass has colour to refract. */
export function AmbientBackdrop() {
  return (
    <div className="ambient" aria-hidden>
      <div className="ambient-orb a" />
      <div className="ambient-orb b" />
    </div>
  );
}

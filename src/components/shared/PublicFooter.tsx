import { CONTACT_EMAIL } from "@/lib/site";
import React from "react";
import Link from "next/link";

const columns = [
  {
    title: "Learn",
    links: [
      ["Careers", "/careers"],
      ["Skills", "/roadmaps"],
      ["Skill check", "/learner/assessment"],
      ["My roadmap", "/learner/roadmap"],
      ["Practice briefs", "/learner/practice"],
      ["Portfolio", "/learner/portfolio"],
      ["Become an earner", "/learner/become-earner"],
    ],
  },
  {
    title: "Earn",
    links: [
      ["Funded projects", "/earner/find-projects"],
      ["Earnings", "/earner/earnings"],
      ["Teams", "/earner/teams"],
      ["Reviews", "/earner/reviews"],
    ],
  },
  {
    title: "Hire",
    links: [
      ["Post a brief", "/business/post-project"],
      ["Browse earners", "/business/browse-earners"],
      ["Escrow and payments", "/business/payments"],
      ["For businesses", "/for-businesses"],
    ],
  },
  {
    title: "Company",
    links: [
      ["How it works", "/how-it-works"],
      ["Explore skills", "/explore-skills"],
      ["About", "/about"],
      ["Founders", "/founders"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export function PublicFooter() {
  return (
    <footer id="contact" className="relative z-10 overflow-hidden bg-ink text-field">
      <div aria-hidden className="footer-aurora" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div data-reveal className="lg:col-span-4">
            <Link href="/" aria-label="DokkhoNagorik home" className="inline-flex items-center gap-2.5">
              <StitchMark />
              <span className="font-display type-semicondensed text-[22px] font-semibold tracking-[-0.01em]">
                DokkhoNagorik
              </span>
            </Link>
            <p className="mt-5 text-[15.5px] leading-relaxed text-field/70 max-w-[38ch]">
              AI-guided career matching, roadmaps, verifiable certificates and a CV that proves your
              skills, built for Bangladesh.
            </p>
            {CONTACT_EMAIL && (
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link mt-6 inline-block text-[15px] font-medium text-field">
                {CONTACT_EMAIL}
              </a>
            )}
            <p className={`${CONTACT_EMAIL ? "mt-2" : "mt-6"} text-[14px] text-field/55`}>Dhaka, Bangladesh</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-10">
            {columns.map((col, n) => (
              <div key={col.title} data-reveal style={{ "--i": n + 1 } as React.CSSProperties}>
                <h2 className="text-[14px] font-semibold text-haldi">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="footer-link text-[15px] text-field/75 hover:text-field">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Giant Bangla wordmark: letters rise in, then a light passes across it once */}
        <p
          lang="bn"
          aria-label="দক্ষ নাগরিক"
          data-reveal
          className="footer-word mt-12 select-none font-display type-condensed font-semibold text-[clamp(84px,17vw,248px)]"
        >
          {Array.from(WORD).map((ch, i) => (
            <span key={i} aria-hidden className="ch" style={{ "--i": i } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </p>

        <div data-reveal>
          <div aria-hidden className="footer-stitch mt-6 stitch-x text-shapla/60" />
        </div>

        <div className="mt-8 pb-14 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13.5px] text-field/55">
          <p>© 2026 DokkhoNagorik. A working prototype for the Little Hope AI competition. Some profiles and projects are samples, and payments are simulated.</p>
        </div>
      </div>
    </footer>
  );
}

// Split by grapheme so Bangla conjuncts (ক্ষ) stay whole while each piece animates.
const WORD_TEXT = "দক্ষ নাগরিক";
const WORD: string[] = (() => {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: string }) => { segment: (t: string) => Iterable<{ segment: string }> } }).Segmenter;
  return Seg ? Array.from(new Seg("bn", { granularity: "grapheme" }).segment(WORD_TEXT), (x) => x.segment) : Array.from(WORD_TEXT);
})();

/** The Stitched D with each stitch as its own path, so the stitches can sew in one after another. */
function StitchMark() {
  return (
    <svg viewBox="0 0 256 256" aria-hidden data-reveal className="stitch-mark h-7 w-7 shrink-0 text-field">
      <g fill="currentColor" transform="translate(4 0)">
        <path d="M40 40H128V76H76V180H128V216H40Z" />
        <path className="st" d="M128 40A88 88 0 0 1 199.89 77.25L168.5 95.38A52 52 0 0 0 128 76Z" />
        <path className="st" d="M209.63 90.11A90 90 0 0 1 209.63 165.89L176.5 146.76A52 52 0 0 0 176.5 109.24Z" />
        <path className="st" d="M199.89 178.75A88 88 0 0 1 128 216L128 180A52 52 0 0 0 168.5 160.62Z" />
      </g>
    </svg>
  );
}

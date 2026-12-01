import React from "react";
import Link from "next/link";
import { Wordmark } from "./PublicNavbar";

const columns = [
  {
    title: "Learn",
    links: [
      ["Skill check", "/learner/assessment"],
      ["Roadmaps", "/roadmaps"],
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
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export function PublicFooter() {
  return (
    <footer id="contact" className="relative z-10 bg-ink text-field">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-20 pb-10">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="DokkhoNagorik home">
              <Wordmark tone="field" />
            </Link>
            <p className="mt-5 text-[15.5px] leading-relaxed text-field/70 max-w-[38ch]">
              Skill checks, roadmaps and escrow-funded projects for designers and engineers in
              Bangladesh.
            </p>
            <a
              href="mailto:support@dokkhonagorik.io"
              className="mt-6 inline-block text-[15px] font-medium text-field underline decoration-field/30 underline-offset-4 hover:decoration-field"
            >
              support@dokkhonagorik.io
            </a>
            <p className="mt-2 text-[14px] text-field/55">Dhaka, Bangladesh</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[14px] font-semibold text-haldi">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-[15px] text-field/75 hover:text-field transition-colors">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div aria-hidden className="mt-20 stitch-x text-shapla/60" />

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13.5px] text-field/55">
          <p>© 2026 DokkhoNagorik. Escrow payouts via bKash, Nagad, BEFTN and NPSB.</p>
          <Link href="/admin" className="hover:text-field transition-colors w-fit">
            Admin console
          </Link>
        </div>
      </div>
    </footer>
  );
}

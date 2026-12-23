import React from "react";
import Link from "next/link";
import { founders, studyLine } from "@/components/landing/founders";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { Award, Target, Users } from "lucide-react";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

const pillars = [
  {
    icon: Target,
    title: "A clear direction",
    body: "Choose a whole career or one skill. Each has its lessons in order, with the hours it takes and where demand is moving.",
  },
  {
    icon: Award,
    title: "Proof of what you can do",
    body: "Every stage ends with a project. Your portfolio, certificates and CV collect the results on one page you can send to anyone.",
  },
  {
    icon: Users,
    title: "Help in your language",
    body: "The AI coach plans with you, and any lesson can be explained in simple Bangla or English and read aloud.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[760px]">
            <p lang="bn" className="font-display text-[20px] text-paddy font-medium">
              দক্ষ নাগরিক
            </p>
            <h1
              data-reveal
              className="mt-3 font-display type-condensed text-[clamp(48px,7vw,96px)] leading-[0.92] font-semibold tracking-[-0.01em] text-balance"
            >
              About DokkhoNagorik
            </h1>
            <p
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-6 text-[18px] leading-relaxed text-ink-soft max-w-[60ch] text-pretty"
            >
              Learn digital skills with a clear direction, and show what you can do.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6 text-[17px] leading-relaxed text-ink-soft max-w-[65ch]">
              <h2 className="font-display type-semicondensed text-[clamp(28px,3.2vw,40px)] leading-[1.05] font-semibold text-ink">
                Why we are building it
              </h2>
              <p>
                A lot of people in Bangladesh spend hundreds of hours on video courses and still can&apos;t
                find their first paid job.
              </p>
              <p>
                DokkhoNagorik puts the whole path in one place: which career fits you, what to learn first, free lessons
                for each step, projects to practise on, and a portfolio and CV built from what you finish.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Create a free account
                </Link>
                <Link
                  href="/how-it-works"
                  className="glass glass-button inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-ink"
                >
                  See how it works
                </Link>
              </div>
            </div>

            <ul className="lg:col-span-5 glass-strong rounded-[28px] p-6 sm:p-8 space-y-8">
              {pillars.map((p, n) => (
                <li
                  key={p.title}
                  data-reveal
                  style={{ "--i": n } as React.CSSProperties}
                  className="relative z-[2] flex gap-4"
                >
                  <p.icon className="h-5 w-5 shrink-0 mt-1 text-paddy" aria-hidden />
                  <div>
                    <h3 className="font-display type-semicondensed text-[22px] leading-tight font-semibold">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="founders-h" className="mt-24 lg:mt-32">
            <h2
              id="founders-h"
              data-reveal
              className="font-display type-semicondensed text-[clamp(28px,3.2vw,40px)] leading-[1.05] font-semibold"
            >
              The people building it
            </h2>
            <p data-reveal className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">
              DokkhoNagorik is built by three students at KUET (Khulna University of Engineering &amp; Technology).{" "}
              <Link href="/founders" className="font-semibold text-paddy underline underline-offset-4">
                Meet them
              </Link>
              .
            </p>
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {founders.map((p, n) => (
                <li
                  key={p.name}
                  data-reveal
                  style={{ "--i": n } as React.CSSProperties}
                  className="glass-strong rounded-[24px] p-6 sm:p-7"
                >
                  <div className="relative z-[2] flex items-center gap-4">
                    <span
                      aria-hidden
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paddy-wash font-display text-[24px] font-semibold text-paddy-deep"
                    >
                      {p.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-display type-semicondensed text-[24px] leading-tight font-semibold">{p.name}</p>
                      <p className="mt-1 text-[15px] text-ink-soft">
                        {p.title}, {p.role}
                        <span className="block text-ink-muted">{studyLine(p)}</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

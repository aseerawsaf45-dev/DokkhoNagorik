import React from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { Award, Target, Users } from "lucide-react";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

const pillars = [
  {
    icon: Target,
    title: "A clear direction",
    body: "Each roadmap is built around the work small businesses here actually post, so study time goes into skills someone will pay for.",
  },
  {
    icon: Award,
    title: "Proof, not certificates",
    body: "Practice briefs become reviewed case studies: the problem, your approach and the finished files a client can open.",
  },
  {
    icon: Users,
    title: "Safe for both sides",
    body: "Businesses fund each project into escrow before work starts and release it milestone by milestone, so nobody works or pays on trust alone.",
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
              Learn with direction, prove what you can do, and get paid for it by businesses in Bangladesh.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6 text-[17px] leading-relaxed text-ink-soft max-w-[65ch]">
              <h2 className="font-display type-semicondensed text-[clamp(28px,3.2vw,40px)] leading-[1.05] font-semibold text-ink">
                Why we are building it
              </h2>
              <p>
                A lot of people in Bangladesh spend hundreds of hours on video courses and still can&apos;t
                find their first paid job. At the same time, small businesses need design, web and marketing
                help, but they have been let down by freelancers who disappear or agencies they can&apos;t
                afford.
              </p>
              <p>
                DokkhoNagorik connects the two with a <strong className="font-semibold text-ink">skill-to-income path</strong>.
                Instead of handing out certificates, we take learners through briefs modelled on real client
                work, turn the results into case studies a business can check, and match them with local
                projects paid through milestone escrow.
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
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

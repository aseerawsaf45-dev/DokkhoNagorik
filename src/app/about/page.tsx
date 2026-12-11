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

          <section
            id="verification"
            aria-labelledby="verification-h"
            className="mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-5 max-w-[60ch]">
              <h2
                id="verification-h"
                className="font-display type-semicondensed text-[clamp(28px,3.2vw,40px)] leading-[1.05] font-semibold text-balance"
              >
                Why we ask for your ID
              </h2>
              <p lang="bn" className="mt-5 font-display text-[22px] leading-snug text-ink">
                একটু ঝামেলা হবে, কিন্তু security লাগবে।
              </p>
              <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
                It is a little extra work, and we would rather say so. But a business pays into escrow before any work
                starts, so it needs to know it is dealing with a real person. Checking IDs also stops one person from
                running several accounts to fake reviews or take projects they can&apos;t deliver.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                You verify once, from{" "}
                <Link href="/learner/settings#verification" className="font-semibold text-paddy underline-offset-4 hover:underline">
                  your settings
                </Link>
                . It is the last step to a complete profile.
              </p>
            </div>

            <div className="lg:col-span-7 glass-strong rounded-[28px] p-6 sm:p-8">
              <dl className="relative z-[2] divide-y divide-ink/10">
                {[
                  {
                    q: "What we accept",
                    a: "A student ID card from a school, college or university in Bangladesh, or your national ID (NID) card. A clear photo or a PDF scan, up to 5 MB. We never ask you to type your NID number.",
                  },
                  {
                    q: "Who sees it",
                    a: "One reviewer on our team, to check that the name and photo match your account. Businesses and other learners never see the document. They only see a Verified badge on your profile.",
                  },
                  {
                    q: "How we keep it",
                    a: "The document is stored encrypted and deleted 30 days after review. After that we keep only the result: verified or not, the date, and whether it was a student ID or an NID.",
                  },
                  {
                    q: "How long it takes",
                    a: "In this prototype you can approve it yourself from Settings to see the result straight away. In the live service a reviewer does it and you get a notification when it is done. If the photo is blurred or cut off, you can send a new one.",
                  },
                  {
                    q: "In this prototype",
                    a: "Nothing is uploaded. Only the file name is saved in your browser, so you can try the flow without sharing a real document.",
                  },
                ].map((item) => (
                  <div key={item.q} className="py-5 first:pt-0 last:pb-0">
                    <dt className="font-display type-semicondensed text-[20px] leading-tight font-semibold">{item.q}</dt>
                    <dd className="mt-2 text-[16px] leading-relaxed text-ink-soft">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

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
              . It is a working prototype for the Little Hope AI competition: the roadmaps, accounts, CVs and
              certificates all work, some learner profiles and business projects are samples, and payments are
              simulated.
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

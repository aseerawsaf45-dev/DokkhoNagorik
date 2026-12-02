import Link from "next/link";
import type { CSSProperties } from "react";
import { Check, Minus } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { HeroLedger } from "@/components/landing/HeroLedger";
import DotField from "@/components/landing/DotField";
import { ProjectsLedger } from "@/components/landing/ProjectsLedger";
import { EarningsEstimator } from "@/components/landing/EarningsEstimator";
import { comparison, faqs, personas, steps } from "@/components/landing/data";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
const i = (n: number) => ({ "--i": n }) as CSSProperties;

function SectionHeading({
  id,
  title,
  lede,
  tone = "light",
}: {
  id: string;
  title: string;
  lede?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-[760px]">
      <h2
        id={id}
        data-reveal
        className="font-display type-semicondensed text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.01em] text-balance"
      >
        {title}
      </h2>
      {lede && (
        <p
          data-reveal
          style={i(1)}
          className={`mt-5 text-[18px] leading-[1.6] max-w-[60ch] text-pretty ${
            tone === "dark" ? "text-field/75" : "text-ink-soft"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

// Product facts, not usage figures: the platform isn't live, so nothing here counts users or money.
const facts = [
  { value: "40 min", label: "free skill check" },
  { value: "Same day", label: "payout after you're approved" },
  { value: "৳0", label: "to withdraw to bKash or bank" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen text-ink">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <DotField
          gradientFrom="#1C6B48"
          gradientTo="#F2C14E"
          glowColor="#F2C14E"
          dotRadius={1.5}
          dotSpacing={16}
          cursorRadius={240}
          bulgeStrength={0.6}
          glowRadius={160}
          baseOpacity={0.45}
          waveAmplitude={2}
          sparkle
          lightMode
          opacity={0.5}
        />
      </div>
      <PublicNavbar />

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-28">
          <div className={`${shell} relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center`}>
            <div className="lg:col-span-7">
              <p lang="bn" className="mask-line font-display text-[20px] sm:text-[22px] text-paddy font-medium">
                <span style={i(0)}>দক্ষতা থেকে আয়</span>
              </p>
              <h1
                id="hero-title"
                className="font-display type-condensed font-semibold text-[clamp(56px,9.4vw,132px)] leading-[0.88] tracking-[-0.015em] mt-4"
              >
                <span className="mask-line">
                  <span style={i(1)}>Learn it. Prove it.</span>
                </span>
                <span className="mask-line">
                  <span style={i(2)}>Get paid in full.</span>
                </span>
              </h1>
              <p
                data-reveal
                style={i(4)}
                className="mt-8 text-[19px] sm:text-[20px] leading-[1.55] text-ink-soft max-w-[52ch] text-pretty"
              >
                DokkhoNagorik takes you from a skill check to paid work for Bangladeshi businesses. Every
                project is funded into escrow before you start, and each approved milestone lands in your
                bKash, Nagad or bank account the same day.
              </p>
              <div data-reveal style={i(5)} className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href="/register"
                  className="press inline-flex h-[52px] items-center rounded-full bg-paddy px-7 text-[16px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Create a free account
                </Link>
                <Link
                  href="/business/post-project"
                  className="glass glass-button inline-flex h-[52px] items-center rounded-full px-7 text-[16px] font-semibold text-ink"
                >
                  Post a brief
                </Link>
              </div>
              <dl data-reveal style={i(6)} className="mt-14 grid grid-cols-3 gap-6 max-w-[560px] border-t border-ink/10 pt-6">
                {facts.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-[26px] sm:text-[30px] leading-none font-semibold tabular-nums">
                      {s.value}
                    </dd>
                    <dd className="text-[13.5px] text-ink-muted mt-2 leading-snug">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5" data-reveal style={i(3)}>
              <HeroLedger />
              <p className="text-[13px] text-ink-muted mt-4 pl-2">
                Try it: approve the next milestone as the client would.
              </p>
            </div>
          </div>
        </section>

        {/* Contrast */}
        <section aria-labelledby="diff-title" className="py-12 lg:py-16">
          <div className={shell}>
            <div className="glass-strong rounded-[36px] px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
              <SectionHeading
                id="diff-title"
                title="You don't pitch for work here. You qualify for it."
                lede="Open marketplaces ask you to bid first and hope later. We flipped the order, so the risk sits with the platform, not with you."
              />
              <div className="mt-14 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left border-collapse">
                  <caption className="sr-only">Bidding marketplaces compared with DokkhoNagorik</caption>
                  <thead>
                    <tr className="border-b border-ink/80">
                      <th scope="col" className="w-[28%] pb-4">
                        <span className="sr-only">Question</span>
                      </th>
                      <th scope="col" className="w-[36%] pb-4 text-[15px] font-medium text-ink-muted">
                        Bidding marketplaces
                      </th>
                      <th scope="col" className="w-[36%] pb-4 text-[15px] font-semibold text-paddy">
                        DokkhoNagorik
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, n) => (
                      <tr key={row.q} data-reveal style={i(n)} className="border-b border-ink/10 align-top">
                        <th scope="row" className="py-6 pr-6 font-display text-[20px] leading-snug font-semibold">
                          {row.q}
                        </th>
                        <td className="py-6 pr-6 text-[16px] leading-relaxed text-ink-muted">
                          <span className="flex gap-3">
                            <Minus className="h-5 w-5 shrink-0 mt-0.5 text-ink-muted/60" aria-hidden />
                            {row.elsewhere}
                          </span>
                        </td>
                        <td className="py-6 text-[16px] leading-relaxed text-ink">
                          <span className="flex gap-3">
                            <Check className="h-5 w-5 shrink-0 mt-0.5 text-paddy" aria-hidden />
                            {row.here}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="py-20 lg:py-32">
          <div className={shell}>
            <SectionHeading
              id="how-title"
              title="From your first skill check to your first payout"
              lede="Roadmaps run from about 160 to 260 hours of study depending on the field, plus a hands-on project at the end of each stage. At 10 hours a week that's roughly four to seven months."
            />
            <ol className="relative mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14">
              <div aria-hidden className="hidden lg:block absolute top-[23px] left-6 right-[12%] stitch-x text-shapla/70" />
              {steps.map((s, n) => (
                <li key={s.title} className="relative" data-reveal style={i(n)}>
                  <span
                    aria-hidden
                    className={`relative z-10 grid h-12 w-12 place-items-center rounded-full font-display text-[19px] font-semibold ${
                      n === steps.length - 1 ? "bg-paddy text-white" : "glass-strong text-ink"
                    }`}
                  >
                    {n + 1}
                  </span>
                  <h3 className="font-display type-semicondensed text-[26px] leading-tight font-semibold mt-6">{s.title}</h3>
                  <p className="text-[16px] leading-[1.65] text-ink-soft mt-3 max-w-[34ch]">{s.body}</p>
                  <p className="text-[14px] text-paddy font-medium mt-4">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Funded projects */}
        <section aria-labelledby="projects-title" className="pb-20 lg:pb-32">
          <div className={shell}>
            <div className="mb-12">
              <SectionHeading
                id="projects-title"
                title="What a brief looks like"
                lede="Examples of the work Bangladeshi small businesses hire for, with realistic budgets. A business pays the full budget into escrow before a brief opens to applicants."
              />
            </div>
            <ProjectsLedger />
          </div>
        </section>

        {/* Earnings: dark glass room with its own light */}
        <section aria-labelledby="earn-title" className="relative overflow-hidden bg-ink text-field py-20 lg:py-32">
          <div className={`${shell} relative`}>
            <div className="mb-14">
              <SectionHeading
                id="earn-title"
                tone="dark"
                title="What a month of milestones looks like"
                lede="Pick your field and your hours. We multiply them by a typical mid-level rate for Bangladeshi freelancers in that field, so treat the result as a rough guide."
              />
            </div>
            <div data-reveal className="glass-dark rounded-[32px] p-6 sm:p-10 lg:p-12">
              <EarningsEstimator />
            </div>
          </div>
        </section>

        {/* Two audiences */}
        <section aria-label="Who it's for" className="py-20 lg:py-32">
          <div className={`${shell} grid grid-cols-1 lg:grid-cols-2 gap-6`}>
            {[
              {
                eyebrow: "For learners and earners",
                title: "Stop collecting certificates nobody reads",
                points: [
                  "A free skill check and roadmap, in your field",
                  "Case studies reviewed by senior engineers and designers",
                  "Paid work where the money is in escrow before you start",
                ],
                cta: { label: "Take the skill check", href: "/register?role=learner", primary: true },
              },
              {
                eyebrow: "For businesses",
                title: "Hire people whose work you've already seen",
                points: [
                  "Pay per milestone, only when you approve the work",
                  "Applicants who passed the skill check your brief asks for",
                  "An invoice for every milestone you pay",
                ],
                cta: { label: "Post a brief", href: "/business/post-project", primary: false },
              },
            ].map((card, n) => (
              <div
                key={card.title}
                data-reveal
                style={i(n)}
                className="glass-strong rounded-[32px] p-8 sm:p-12 flex flex-col"
              >
                <p className="relative z-[2] text-[15px] text-paddy font-medium">{card.eyebrow}</p>
                <h2 className="relative z-[2] font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.05] font-semibold mt-3 text-balance">
                  {card.title}
                </h2>
                <ul className="relative z-[2] mt-8 space-y-4 text-[16.5px] leading-relaxed text-ink-soft flex-1">
                  {card.points.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="h-5 w-5 shrink-0 mt-1 text-paddy" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <Link
                  href={card.cta.href}
                  className={`relative z-[2] mt-10 inline-flex h-12 w-fit items-center rounded-full px-6 text-[15px] font-semibold ${
                    card.cta.primary
                      ? "press bg-paddy text-white hover:bg-paddy-deep"
                      : "press bg-ink text-field hover:bg-paddy-deep"
                  }`}
                >
                  {card.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Who it's built for: example people, not testimonials */}
        <section aria-labelledby="people-title" className="pb-20 lg:pb-28">
          <div className={shell}>
            <div className="glass rounded-[36px] px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
              <SectionHeading
                id="people-title"
                title="Built for three kinds of people"
                lede="We designed the product around these situations. They're composites, not customers."
              />
              <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
                {personas.map((p, n) => (
                  <div key={p.who} data-reveal style={i(n)} className="relative z-[2]">
                    <h3 className="font-display type-semicondensed text-[24px] leading-tight font-semibold">{p.who}</h3>
                    <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">{p.now}</p>
                    <div aria-hidden className="mt-5 w-16 stitch-x text-shapla/70" />
                    <p className="mt-5 text-[16px] leading-relaxed text-ink">{p.path}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="py-20 lg:py-28">
          <div className={`${shell} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
            <div className="lg:col-span-4">
              <h2
                id="faq-title"
                data-reveal
                className="font-display type-semicondensed text-[clamp(34px,4.2vw,52px)] leading-[1.02] font-semibold lg:sticky lg:top-28"
              >
                Questions people ask first
              </h2>
              <p data-reveal style={i(1)} className="mt-5 text-[16px] text-ink-soft leading-relaxed">
                Something else?{" "}
                <a href="mailto:support@dokkhonagorik.io" className="text-paddy font-medium underline underline-offset-4">
                  Write to us
                </a>
                . We reply within a working day.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {faqs.map((f, n) => (
                <details
                  key={f.q}
                  data-reveal
                  style={i(n)}
                  className="glass-strong group rounded-[22px] px-6 sm:px-8"
                  open={n === 0}
                >
                  <summary className="relative z-[2] flex items-center justify-between gap-6 py-6 font-display text-[21px] sm:text-[23px] leading-snug font-semibold">
                    {f.q}
                    <span
                      aria-hidden
                      className="faq-sign relative h-5 w-5 shrink-0 transition-transform duration-300 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-5 before:-translate-y-1/2 before:bg-ink after:absolute after:left-1/2 after:top-0 after:h-5 after:w-[2px] after:-translate-x-1/2 after:bg-ink"
                    />
                  </summary>
                  <p className="relative z-[2] pb-7 -mt-1 text-[17px] leading-[1.65] text-ink-soft max-w-[64ch]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section aria-labelledby="close-title" className="pb-24 lg:pb-32">
          <div className={shell}>
            <div
              data-reveal
              className="relative overflow-hidden rounded-[36px] bg-paddy text-white px-6 sm:px-12 lg:px-16 pt-14 sm:pt-16 pb-12"
            >
              <p
                lang="bn"
                aria-hidden
                className="font-display type-condensed font-semibold leading-[0.8] text-[clamp(92px,19vw,260px)] text-white/[0.1] -ml-1 select-none whitespace-nowrap"
              >
                দক্ষ নাগরিক
              </p>
              <div className="relative mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <h2
                    id="close-title"
                    className="font-display type-semicondensed text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-semibold text-balance"
                  >
                    Dokkho nagorik means skilled citizen. Become one.
                  </h2>
                  <p className="mt-5 text-[18px] leading-relaxed text-white/80 max-w-[52ch]">
                    The skill check takes 40 minutes and costs nothing. Your results, and the briefs you
                    could apply for, show up as soon as you finish.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <Link
                    href="/register"
                    className="press inline-flex h-[52px] items-center rounded-full bg-white px-7 text-[16px] font-semibold text-paddy-deep hover:bg-field"
                  >
                    Create a free account
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="glass-dark glass-button inline-flex h-[52px] items-center rounded-full px-6 text-[16px] font-semibold text-white"
                  >
                    How it works
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

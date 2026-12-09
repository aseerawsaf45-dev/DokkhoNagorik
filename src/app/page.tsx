import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, BadgeCheck, Flame, MapPin, Quote, Sparkles, Users } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import DotField from "@/components/landing/DotField";
import { IntroVideo } from "@/components/landing/IntroVideo";
import { taka } from "@/components/landing/data";
import {
  aboutStats,
  homeFaqs,
  journey,
  smeOpportunities,
  smeReviews,
  stories,
  topSkills,
  topTalents,
  trending,
} from "@/components/landing/home";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
const i = (n: number) => ({ "--i": n }) as CSSProperties;

function SectionHeading({
  id,
  title,
  lede,
  bn,
  tone = "light",
}: {
  id: string;
  title: string;
  lede?: string;
  bn?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-[760px]">
      {bn && (
        <p lang="bn" data-reveal className={`font-display text-[18px] font-medium ${tone === "dark" ? "text-haldi" : "text-paddy"}`}>
          {bn}
        </p>
      )}
      <h2
        id={id}
        data-reveal
        className="mt-2 font-display type-semicondensed text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.01em] text-balance"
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

function SampleNote({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <p className={`mt-6 text-[13px] ${tone === "dark" ? "text-field/55" : "text-ink-muted"}`}>{children}</p>;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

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
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-24">
          <div className={`${shell} relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center`}>
            <div className="lg:col-span-6">
              <p
                data-reveal
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-paddy-deep"
              >
                <Sparkles className="relative z-[2] h-4 w-4" aria-hidden />
                <span className="relative z-[2]">Bangladesh&apos;s first AI pioneer for digital career skills</span>
              </p>
              <h1
                id="hero-title"
                className="font-display type-condensed font-semibold text-[clamp(52px,8.2vw,118px)] leading-[0.9] tracking-[-0.015em] mt-6"
              >
                <span className="mask-line">
                  <span style={i(1)}>Learn the skill.</span>
                </span>
                <span className="mask-line">
                  <span style={i(2)}>Prove it.</span>
                </span>
                <span className="mask-line">
                  <span style={i(3)} className="text-paddy">
                    Build your career.
                  </span>
                </span>
              </h1>
              <p lang="bn" data-reveal style={i(4)} className="mt-6 font-display text-[22px] text-ink-soft">
                দক্ষতা গড়ো, ভবিষ্যৎ গড়ো
              </p>
              <p
                data-reveal
                style={i(5)}
                className="mt-4 text-[18px] sm:text-[19px] leading-[1.6] text-ink-soft max-w-[50ch] text-pretty"
              >
                Tell us your interests and goal. Our AI suggests a career that fits you, builds a step-by-step
                roadmap with free resources, and turns what you learn into badges, certificates, a portfolio and an
                ATS-friendly CV.
              </p>
              <div data-reveal style={i(6)} className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/register?role=learner"
                  className="press inline-flex h-[52px] items-center rounded-full bg-paddy px-7 text-[16px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Start learning free
                </Link>
                <Link
                  href="/roadmaps"
                  className="glass glass-button inline-flex h-[52px] items-center rounded-full px-7 text-[16px] font-semibold text-ink"
                >
                  <span className="relative z-[2]">Explore roadmaps</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal style={i(3)}>
              <IntroVideo />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="py-12 lg:py-16">
          <div className={shell}>
            <div className="glass-strong rounded-[36px] px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="relative z-[2] grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                <div className="lg:col-span-6">
                  <SectionHeading
                    id="about-title"
                    bn="দক্ষ নাগরিক কী?"
                    title="A skilled citizen, guided by AI"
                    lede="Dokkho nagorik means skilled citizen. We help students, graduates and career switchers in Bangladesh learn in-demand digital skills with a clear direction, then prove them with work people can see."
                  />
                </div>
                <dl className="lg:col-span-6 grid grid-cols-2 gap-x-8 gap-y-10">
                  {aboutStats.map((s, n) => (
                    <div key={s.label} data-reveal style={i(n)} className="border-t border-ink/15 pt-5">
                      <dt className="sr-only">{s.label}</dt>
                      <dd
                        className="font-display type-condensed text-[clamp(48px,6vw,76px)] leading-none font-semibold text-paddy tabular-nums"
                        data-count={s.value}
                        data-prefix={s.prefix ?? ""}
                        data-suffix={s.suffix}
                      >
                        {s.prefix ?? ""}
                        {s.value}
                        {s.suffix}
                      </dd>
                      <dd className="mt-2 text-[15px] text-ink-soft">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <SampleNote>Prototype figures for the competition demo.</SampleNote>
            </div>
          </div>
        </section>

        {/* Top skills */}
        <section id="skills" aria-labelledby="skills-title" className="py-20 lg:py-28">
          <div className={shell}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                id="skills-title"
                bn="জনপ্রিয় দক্ষতা"
                title="Top skills to learn now"
                lede="Picked for what Bangladeshi businesses and online clients hire for today. Each one has a free roadmap."
              />
              <Link href="/explore-skills" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-paddy hover:text-paddy-deep">
                All skills <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {topSkills.map((s, n) => (
                <li key={s.name} data-reveal style={i(n % 4)}>
                  <Link
                    href={s.href}
                    className="glass-strong group flex h-full flex-col rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative z-[2] flex items-start justify-between gap-3">
                      <span lang="bn" className="font-display text-[15px] text-paddy">
                        {s.bn}
                      </span>
                      {s.tag && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                            s.tag === "Trending" ? "bg-haldi/40 text-ink" : "bg-shapla-wash text-shapla"
                          }`}
                        >
                          {s.tag === "Trending" && <Flame className="h-3 w-3" aria-hidden />}
                          {s.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="relative z-[2] mt-3 font-display type-semicondensed text-[25px] leading-tight font-semibold">
                      {s.name}
                    </h3>
                    <p className="relative z-[2] mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{s.blurb}</p>
                    <p className="relative z-[2] mt-5 flex items-center justify-between text-[14px] font-medium text-ink-muted">
                      {s.weeks}
                      <ArrowUpRight className="h-4 w-4 text-paddy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Top talents */}
        <section id="talents" aria-labelledby="talents-title" className="pb-20 lg:pb-28">
          <div className={shell}>
            <SectionHeading
              id="talents-title"
              bn="সেরা প্রতিভা"
              title="Top talents this month"
              lede="Ranked by verified skills, badges and the projects in their portfolio. Open a profile to see the proof."
            />
            <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {topTalents.map((t, n) => (
                <li key={t.handle} data-reveal style={i(n)}>
                  <Link href={`/u/${t.handle}`} className="glass-strong group flex h-full flex-col rounded-[26px] p-6">
                    <div className="relative z-[2] flex items-center gap-4">
                      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paddy font-display text-[20px] font-semibold text-white">
                        {initials(t.name)}
                        <span className="absolute -bottom-1 -right-1 grid h-6 min-w-6 place-items-center rounded-full bg-haldi px-1 text-[11px] font-bold text-ink ring-2 ring-white">
                          {n + 1}
                        </span>
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[20px] leading-tight font-semibold truncate">{t.name}</p>
                        <p className="mt-1 flex items-center gap-1 text-[13.5px] text-ink-muted">
                          <MapPin className="h-3.5 w-3.5" aria-hidden /> {t.city}
                        </p>
                      </div>
                    </div>
                    <p className="relative z-[2] mt-5 text-[15px] font-medium text-ink">{t.skill}</p>
                    <div className="relative z-[2] mt-2 flex items-center gap-3">
                      <span className="text-[13px] font-semibold text-paddy">Level {t.level}</span>
                      <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                        <span className="block h-full rounded-full bg-paddy" style={{ width: `${t.level * 10}%` }} />
                      </span>
                    </div>
                    <ul className="relative z-[2] mt-4 flex flex-wrap gap-1.5" aria-label="Badges">
                      {t.badges.map((b) => (
                        <li key={b} className="inline-flex items-center gap-1 rounded-full bg-paddy-wash px-2.5 py-1 text-[12px] font-medium text-paddy-deep">
                          <BadgeCheck className="h-3 w-3" aria-hidden /> {b}
                        </li>
                      ))}
                    </ul>
                    <p className="relative z-[2] mt-auto pt-5 text-[13.5px] text-ink-muted">
                      {t.projects} portfolio projects · <span className="font-medium text-paddy group-hover:underline">View profile</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <SampleNote>Sample profiles from the demo.</SampleNote>
          </div>
        </section>

        {/* Learner experience */}
        <section id="experience" aria-labelledby="journey-title" className="pb-20 lg:pb-28">
          <div className={shell}>
            <SectionHeading
              id="journey-title"
              bn="শেখার অভিজ্ঞতা"
              title="From not knowing where to start to a CV you're proud of"
              lede="Every learner follows the same four steps. The AI assistant is there at each one."
            />
            <ol className="relative mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14">
              <div aria-hidden className="hidden lg:block absolute top-[23px] left-6 right-[12%] stitch-x text-shapla/70" />
              {journey.map((s, n) => (
                <li key={s.title} className="relative" data-reveal style={i(n)}>
                  <span
                    aria-hidden
                    className={`relative z-10 grid h-12 w-12 place-items-center rounded-full font-display text-[19px] font-semibold ${
                      n === journey.length - 1 ? "bg-paddy text-white" : "glass-strong text-ink"
                    }`}
                  >
                    <span className="relative z-[2]">{n + 1}</span>
                  </span>
                  <p lang="bn" className="mt-6 font-display text-[15px] text-paddy">
                    {s.bn}
                  </p>
                  <h3 className="font-display type-semicondensed text-[26px] leading-tight font-semibold mt-1">{s.title}</h3>
                  <p className="text-[16px] leading-[1.65] text-ink-soft mt-3 max-w-[34ch]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Success talent stories */}
        <section id="stories" aria-labelledby="stories-title" className="relative overflow-hidden bg-ink text-field py-20 lg:py-32">
          <div className={shell}>
            <SectionHeading
              id="stories-title"
              tone="dark"
              bn="সফলতার গল্প"
              title="Success talent stories"
              lede="What learning with a direction looks like after a few weeks or months."
            />
            <ul className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {stories.map((s, n) => (
                <li key={s.name} data-reveal style={i(n)} className="glass-dark flex flex-col rounded-[28px] p-7 sm:p-8">
                  <Quote className="relative z-[2] h-8 w-8 text-shapla" aria-hidden />
                  <blockquote className="relative z-[2] mt-5 flex-1 text-[18px] leading-[1.6] text-field/90">
                    &ldquo;{s.quote}&rdquo;
                  </blockquote>
                  <p className="relative z-[2] mt-6 inline-flex w-fit rounded-full bg-haldi/20 px-3 py-1 text-[13px] font-medium text-haldi">
                    {s.outcome}
                  </p>
                  <div className="relative z-[2] mt-6 flex items-center gap-3 border-t border-field/15 pt-5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-paddy font-display text-[16px] font-semibold">
                      {initials(s.name)}
                    </span>
                    <div>
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-[13.5px] text-field/60">
                        {s.skill} · {s.city}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <SampleNote tone="dark">Sample stories for the prototype.</SampleNote>
          </div>
        </section>

        {/* Trending */}
        <section id="trending" aria-labelledby="trending-title" className="py-20 lg:py-28">
          <div className={shell}>
            <SectionHeading
              id="trending-title"
              bn="এখন ট্রেন্ডিং"
              title="Trending challenges and campaigns"
              lede="Join a challenge, ship something real, and let other learners vote and comment on it."
            />
            <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              {trending.map((t, n) => (
                <li key={t.title} data-reveal style={i(n)} className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 sm:items-center">
                  <span className="sm:col-span-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-haldi/40 px-3 py-1 text-[13px] font-semibold">
                      <Flame className="h-3.5 w-3.5" aria-hidden /> {t.kind}
                    </span>
                  </span>
                  <div className="sm:col-span-6">
                    <h3 className="font-display text-[22px] leading-snug font-semibold">{t.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-soft">{t.detail}</p>
                  </div>
                  <p className="sm:col-span-2 flex items-center gap-1.5 text-[14px] text-ink-muted">
                    <Users className="h-4 w-4" aria-hidden /> {t.people} joined
                  </p>
                  <p className="sm:col-span-2 text-[14px] font-medium text-paddy sm:text-right">{t.ends}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SME bonus */}
        <section id="opportunities" aria-labelledby="sme-title" className="pb-20 lg:pb-28">
          <div className={shell}>
            <div className="glass rounded-[36px] px-6 py-14 sm:px-12 lg:px-16 lg:py-16">
              <div className="relative z-[2] grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-5">
                  <p className="inline-flex rounded-full bg-haldi/40 px-3 py-1 text-[13px] font-semibold">Bonus</p>
                  <h2
                    id="sme-title"
                    className="mt-4 font-display type-semicondensed text-[clamp(30px,3.6vw,46px)] leading-[1.05] font-semibold text-balance"
                  >
                    Earn while you learn, with local businesses
                  </h2>
                  <p className="mt-4 text-[17px] leading-relaxed text-ink-soft max-w-[48ch]">
                    Small businesses post short paid projects. Once a skill is verified, you can apply, and get
                    paid per approved milestone.
                  </p>
                  <ul className="mt-8 space-y-4">
                    {smeReviews.map((r) => (
                      <li key={r.who} className="border-l-2 border-shapla pl-4">
                        <p className="text-[16px] leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
                        <p className="mt-1 text-[13.5px] text-ink-muted">{r.who}</p>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/for-businesses"
                    className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-paddy hover:text-paddy-deep"
                  >
                    For businesses <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
                <ul className="lg:col-span-7 space-y-3">
                  {smeOpportunities.map((o, n) => (
                    <li key={o.title} data-reveal style={i(n)} className="glass-strong rounded-[22px] p-5 sm:p-6">
                      <div className="relative z-[2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-[20px] leading-snug font-semibold">{o.title}</h3>
                          <p className="mt-1 text-[14px] text-ink-muted">
                            {o.business} · needs {o.skill}
                          </p>
                        </div>
                        <p className="font-display text-[24px] font-semibold text-paddy tabular-nums">{taka(o.budget)}</p>
                      </div>
                    </li>
                  ))}
                  <li>
                    <SampleNote>Example projects and reviews.</SampleNote>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="pb-20 lg:pb-28">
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
                Want to know who&apos;s behind it?{" "}
                <Link href="/about#founders-h" className="text-paddy font-medium underline underline-offset-4">
                  Meet the founders
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {homeFaqs.map((f, n) => (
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
                    Sign up, answer a 3-minute survey, and get your first week of learning today. Free.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <Link
                    href="/register?role=learner"
                    className="press inline-flex h-[52px] items-center rounded-full bg-white px-7 text-[16px] font-semibold text-paddy-deep hover:bg-field"
                  >
                    Start learning free
                  </Link>
                  <Link
                    href="/roadmaps"
                    className="glass-dark glass-button inline-flex h-[52px] items-center rounded-full px-6 text-[16px] font-semibold text-white"
                  >
                    <span className="relative z-[2]">See roadmaps</span>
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

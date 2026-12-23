import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, FileText, FolderOpen, ShieldCheck, Sparkles } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import DotField from "@/components/landing/DotField";
import { IntroVideo } from "@/components/landing/IntroVideo";
import { aboutStats, homeFaqs, journey, roadmapWeeks, topSkills } from "@/components/landing/home";
import { CAREER_PATHS, getPath, pathParts, type CareerPath } from "@/lib/paths";
import { encodeCert } from "@/lib/certVerify";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

const homeCareers = ["video", "brand", "marketing", "web", "data", "automation"].map(getPath).filter((p): p is CareerPath => !!p);

// The certificate of the sample account Maliha Chowdhury (see DEMO_STANDING in lib/engagement.ts).
const malihaCert = encodeCert({
  id: "cert-demo-maliha-frontend",
  name: "Maliha Chowdhury",
  track: "frontend",
  month: "2026-10",
  rating: 8.6,
  issuedAt: "2026-11-02T10:00:00.000Z",
});
const proof = [
  {
    icon: ShieldCheck,
    title: "A certificate anyone can verify",
    body: "Pass a month's two timed exams with an average of 7 or more and the certificate comes with a public validation link. Change one detail in the link and it says so.",
    cta: "See a sample certificate",
    href: `/verify/${malihaCert}`,
  },
  {
    icon: FileText,
    title: "An ATS-friendly CV, built for you",
    body: "Skills, projects, certificates with their links, and achievements, written in one column with standard headings so job portals can read every line. Download as PDF or text.",
    cta: "See a sample CV",
    href: "/u/maliha/cv",
  },
  {
    icon: FolderOpen,
    title: "A public profile with real work",
    body: "Your level, badges, portfolio case studies and certificates on one page with its own link, ready to send to an employer or client.",
    cta: "See a sample profile",
    href: "/u/maliha",
  },
];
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
          waveAmplitude={0}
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
                <span className="relative z-[2]">AI-guided digital career skills, built for Bangladesh</span>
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
                Answer a short survey, get matched to careers that fit your interests and time, and get AI advice
                on where to start. Follow a week-by-week roadmap of free resources, with an AI assistant for your
                questions, and turn
                what you learn into badges, verifiable certificates, a portfolio and an ATS-friendly CV.
              </p>
              <div data-reveal style={i(6)} className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/register?role=learner"
                  className="press inline-flex h-[52px] items-center rounded-full bg-paddy px-7 text-[16px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Start learning free
                </Link>
                <Link
                  href="/careers"
                  className="glass glass-button inline-flex h-[52px] items-center rounded-full px-7 text-[16px] font-semibold text-ink"
                >
                  <span className="relative z-[2]">Career or skill?</span>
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
                        data-prefix=""
                        data-suffix={s.suffix}
                      >
                        
                        {s.value}
                        {s.suffix}
                      </dd>
                      <dd className="mt-2 text-[15px] text-ink-soft">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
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
                lede="Picked for what Bangladeshi businesses and online clients hire for. Each one has a free, step-by-step roadmap."
              />
              <Link href="/roadmaps" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-paddy hover:text-paddy-deep">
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
                      
                    </div>
                    <h3 className="relative z-[2] mt-3 font-display type-semicondensed text-[25px] leading-tight font-semibold">
                      {s.name}
                    </h3>
                    <p className="relative z-[2] mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{s.blurb}</p>
                    <p className="relative z-[2] mt-5 flex items-center justify-between text-[14px] font-medium text-ink-muted">
                      {roadmapWeeks(s.href) ? `About ${roadmapWeeks(s.href)} weeks at 10 h a week` : "Skill guide and resources"}
                      <ArrowUpRight className="h-4 w-4 text-paddy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Careers */}
        <section id="careers" aria-labelledby="careers-title" className="pb-20 lg:pb-28">
          <div className={shell}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                id="careers-title"
                bn="পুরো ক্যারিয়ার"
                title="Or choose a whole career"
                lede="Every skill the work needs, in order: the craft, finding clients and growing into a business of your own."
              />
              <Link href="/careers" className="inline-flex shrink-0 items-center gap-1.5 text-[16px] font-semibold text-paddy hover:text-paddy-deep">
                All {CAREER_PATHS.length} careers <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {homeCareers.map((p, n) => (
                <li key={p.id} data-reveal style={i(n % 3)}>
                  <Link href={`/careers/${p.id}`} className="glass-strong group flex h-full flex-col rounded-[26px] p-6">
                    <span lang="bn" className="relative z-[2] font-display text-[15px] text-paddy">
                      {p.bn}
                    </span>
                    <h3 className="relative z-[2] mt-2 font-display type-semicondensed text-[25px] leading-tight font-semibold">{p.title}</h3>
                    <p className="relative z-[2] mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{p.line}</p>
                    <p className="relative z-[2] mt-5 flex items-center justify-between text-[14px] font-medium text-ink-muted">
                      {pathParts(p).length} skills
                      <ArrowUpRight className="h-4 w-4 text-paddy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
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

        {/* Proof: links into the sample account */}
        <section id="stories" aria-labelledby="stories-title" className="relative overflow-hidden bg-ink text-field py-20 lg:py-32">
          <div className={shell}>
            <SectionHeading
              id="stories-title"
              tone="dark"
              bn="প্রমাণ"
              title="Proof you can click"
              lede="What you walk away with. Open each one to see how it looks."
            />
            <ul className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {proof.map((p, n) => (
                <li key={p.title} data-reveal style={i(n)}>
                  <Link href={p.href} className="glass-dark group flex h-full flex-col rounded-[28px] p-7 sm:p-8">
                    <p.icon className="relative z-[2] h-8 w-8 text-haldi" aria-hidden />
                    <h3 className="relative z-[2] mt-5 font-display type-semicondensed text-[26px] leading-tight font-semibold">{p.title}</h3>
                    <p className="relative z-[2] mt-3 flex-1 text-[16.5px] leading-[1.6] text-field/80">{p.body}</p>
                    <p className="relative z-[2] mt-6 inline-flex items-center gap-1.5 border-t border-field/15 pt-5 text-[15px] font-semibold text-haldi">
                      {p.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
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
                <Link href="/founders" className="text-paddy font-medium underline underline-offset-4">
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
                    href="/careers"
                    className="glass-dark glass-button inline-flex h-[52px] items-center rounded-full px-6 text-[16px] font-semibold text-white"
                  >
                    <span className="relative z-[2]">See careers</span>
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

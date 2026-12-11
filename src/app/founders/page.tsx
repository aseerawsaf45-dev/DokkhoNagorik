import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Flame, Sparkles } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { LogoMark } from "@/components/shared/LogoMark";
import { founders, foundingStory, studyLine, type Founder } from "@/components/landing/founders";

export const metadata: Metadata = {
  title: "Founders",
  description: "Meet the three KUET students building DokkhoNagorik, an AI-guided platform for digital career skills in Bangladesh.",
};

const shell = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const filled = (s: string) => Boolean(s.trim()) && !s.startsWith("[FILL IN");
// Until the founders write their own story, the page shows the mission (no invented biography).
const story = filled(foundingStory)
  ? foundingStory
  : "We started DokkhoNagorik so that young people in Bangladesh can learn in-demand digital skills with a clear direction, prove them with work people can see, and turn them into a career.";
const showLegend = founders.some((f) => filled(f.aura) || filled(f.fire));

export default function FoundersPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-32 pb-24">
        <header className={`${shell} text-center`}>
          <span className="logo-hover inline-block">
            <LogoMark animated className="mx-auto h-14 w-14 text-paddy" />
          </span>
          <p data-reveal className="mt-6 text-[14px] font-semibold uppercase tracking-[0.14em] text-paddy">
            Founders
          </p>
          <h1
            data-reveal
            className="mx-auto mt-3 max-w-[860px] font-display type-condensed text-[clamp(48px,7vw,92px)] leading-[0.92] font-semibold text-balance"
          >
            Three people, one stubborn idea
          </h1>
          <p data-reveal lang="bn" className="mt-4 font-display text-[22px] text-ink-soft">
            দক্ষ মানুষ, দক্ষ দেশ
          </p>
          <p data-reveal className="mx-auto mt-6 max-w-[62ch] text-[17px] leading-relaxed text-ink-soft">
            {story}
          </p>
        </header>

        <ul className={`${shell} mt-20 grid gap-8 lg:grid-cols-3`}>
          {founders.map((f, n) => (
            <li key={f.name} data-reveal style={{ "--i": n } as CSSProperties}>
              <FounderCard f={f} />
            </li>
          ))}
        </ul>

        <section aria-labelledby="legend-h" className={`${shell} mt-16`}>
          <h2 id="legend-h" className="sr-only">
            What Aura and Fire mean
          </h2>
          {showLegend && (
          <dl className="mx-auto grid max-w-[760px] gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl p-5">
              <dt className="relative z-[2] flex items-center gap-2 font-semibold">
                <Sparkles className="h-4.5 w-4.5 text-haldi" aria-hidden /> Aura
              </dt>
              <dd className="relative z-[2] mt-1 text-[15px] text-ink-soft">The one word the team would use for this person.</dd>
            </div>
            <div className="glass rounded-2xl p-5">
              <dt className="relative z-[2] flex items-center gap-2 font-semibold">
                <Flame className="h-4.5 w-4.5 text-shapla" aria-hidden /> Fire
              </dt>
              <dd className="relative z-[2] mt-1 text-[15px] text-ink-soft">What keeps them building DokkhoNagorik.</dd>
            </div>
          </dl>
          )}
          <p className="mt-12 text-center">
            <Link
              href="/register"
              className="press inline-flex h-12 items-center rounded-full bg-paddy px-7 text-[15px] font-semibold text-white hover:bg-paddy-deep"
            >
              Start learning with us
            </Link>
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

function FounderCard({ f }: { f: Founder }) {
  return (
    <article className="glass-strong flex h-full flex-col items-center rounded-[32px] px-7 pb-8 pt-12 text-center">
      <div className="relative z-[2] h-36 w-36">
        <span className="founder-aura" aria-hidden />
        <span className="founder-aura-ring" aria-hidden />
        <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-full bg-field ring-4 ring-field">
          {f.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={f.photo} alt={`Portrait of ${f.name}`} className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden className="font-display type-condensed text-[64px] font-semibold text-paddy">
              {f.name.charAt(0)}
            </span>
          )}
        </span>
      </div>

      <h2 className="relative z-[2] mt-8 font-display type-semicondensed text-[34px] leading-none font-semibold">{f.name}</h2>
      <p className="relative z-[2] mt-3 inline-flex rounded-full bg-paddy px-3 py-1 text-[13px] font-semibold text-white">{f.title}</p>
      <p className="relative z-[2] mt-3 text-[16px] font-semibold text-ink">{f.role}</p>
      <p className="relative z-[2] mt-2 text-[15.5px] text-ink-soft">{studyLine(f)}</p>

      {(filled(f.aura) || filled(f.fire)) && (
      <dl className="relative z-[2] mt-6 grid w-full grid-cols-1 gap-3 text-left">
        {filled(f.aura) && (
        <div className="rounded-2xl bg-haldi/15 px-4 py-3 ring-1 ring-inset ring-haldi/40">
          <dt className="flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            <Sparkles className="h-3.5 w-3.5 text-haldi" aria-hidden /> Aura
          </dt>
          <dd className="mt-0.5 font-display text-[22px] font-semibold">{f.aura}</dd>
        </div>
        )}
        {filled(f.fire) && (
        <div className="rounded-2xl bg-shapla/10 px-4 py-3 ring-1 ring-inset ring-shapla/30">
          <dt className="flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            <Flame className="flame h-3.5 w-3.5 text-shapla" aria-hidden /> Fire
          </dt>
          <dd className="mt-0.5 text-[15.5px] leading-snug text-ink">{f.fire}</dd>
        </div>
        )}
      </dl>
      )}

      {filled(f.bio) && <p className="relative z-[2] mt-5 text-left text-[15px] leading-relaxed text-ink-soft">{f.bio}</p>}

      <div className="relative z-[2] mt-auto w-full pt-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">Responsible for</p>
        <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
          {f.responsibilities.map((x) => (
            <li key={x} className="rounded-full bg-paddy-wash px-3 py-1 text-[13px] font-medium text-paddy-deep">
              {x}
            </li>
          ))}
        </ul>
      </div>

    </article>
  );
}

import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { LogoMark } from "@/components/shared/LogoMark";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-5 pt-32 pb-24 text-center">
        <span className="logo-hover inline-block">
          <LogoMark animated className="h-16 w-16 text-paddy" />
        </span>
        <p className="mt-8 font-display type-condensed text-[96px] leading-none font-semibold text-paddy">404</p>
        <h1 className="mt-4 font-display type-semicondensed text-[clamp(30px,4vw,44px)] leading-tight font-semibold">
          This page isn&apos;t here
        </h1>
        <p lang="bn" className="mt-2 font-display text-[20px] text-ink-soft">
          পাতাটি খুঁজে পাওয়া যায়নি
        </p>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft">
          The link may be old or mistyped. Start from one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep">
            Home
          </Link>
          <Link href="/careers" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy">
            Careers
          </Link>
          <Link href="/roadmaps" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy">
            Skills
          </Link>
          <Link href="/showcase" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy">
            Showcase
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

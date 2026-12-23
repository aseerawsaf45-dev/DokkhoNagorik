"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { isSample } from "@/lib/sample";
import { PublicFooter } from "./PublicFooter";
import { PublicNavbar } from "./PublicNavbar";

function Message() {
  return (
    <div className="mx-auto max-w-[560px] text-center">
      <h1 className="font-display type-semicondensed text-[clamp(32px,5vw,48px)] leading-[1.05] font-semibold">This part isn&apos;t open yet</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
        We open a section only when it works for everyone. Careers, skills, lessons, quizzes and your CV are ready now.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/careers" className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep">
          See careers
        </Link>
        <Link href="/roadmaps" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy">
          See skills
        </Link>
      </div>
    </div>
  );
}

/** A full page saying a section isn't open. */
export function NotOpenYet() {
  return (
    <div className="relative flex min-h-screen flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="grid flex-1 place-items-center px-5 pt-32 pb-24">
        <Message />
      </main>
      <PublicFooter />
    </div>
  );
}

/** Shows its content to sample accounts only. `inside` is for pages that already sit in a dashboard. */
export function SampleOnly({ children, inside = false }: { children: React.ReactNode; inside?: boolean }) {
  const { currentUser, ready } = useApp();
  if (!ready) return <div className="min-h-screen" aria-busy="true" aria-label="Loading" />;
  if (isSample(currentUser)) return <>{children}</>;
  return inside ? (
    <div className="grid min-h-[70vh] place-items-center text-ink">
      <Message />
    </div>
  ) : (
    <NotOpenYet />
  );
}

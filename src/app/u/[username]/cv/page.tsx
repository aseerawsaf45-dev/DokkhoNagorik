"use client";

import { useRemoteProfile } from "@/components/shared/useRemoteProfile";
import { Suspense, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, FileText, Printer } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { useEngagementVersion } from "@/lib/engagement";
import { useApp } from "@/context/AppContext";
import { buildCv, cvToText, findUserByHandle, type CvEntry } from "@/lib/cv";

const noopSubscribe = () => () => {};

// Printing shows only the CV sheet, on A4, in a plain font: what applicant tracking systems read best.
const PRINT_CSS = `
@page { size: A4; margin: 16mm 16mm; }
@media print {
  html, body { background: #fff !important; }
  body * { visibility: hidden !important; }
  .cv-sheet, .cv-sheet * { visibility: visible !important; }
  .cv-sheet { position: absolute; inset: 0 auto auto 0; width: 100%; padding: 0 !important; box-shadow: none !important; border: 0 !important; }
}
`;

export default function CvPage() {
  return (
    <div className="relative min-h-screen text-ink">
      <style>{PRINT_CSS}</style>
      <div className="print:hidden">
        <PublicNavbar />
      </div>
      <main id="main" className="mx-auto w-full max-w-[860px] px-5 sm:px-8 pt-28 pb-20">
        <Suspense fallback={<div className="h-[900px] rounded-[20px] bg-ink/5" aria-busy="true" />}>
          <CvView />
        </Suspense>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="border-b border-black/70 pb-1 text-[13px] font-bold uppercase tracking-[0.06em]">{title}</h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function Entries({ list }: { list: CvEntry[] }) {
  return (
    <div className="space-y-3">
      {list.map((e) => (
        <div key={e.title + e.meta}>
          <p className="text-[14px] font-bold">{e.title}</p>
          {e.meta && <p className="text-[12.5px] text-black/65 break-all">{e.meta}</p>}
          {e.lines.length > 0 && (
            <ul className="mt-1 list-disc pl-5 text-[13.5px] leading-[1.5]">
              {e.lines.map((l) => (
                <li key={l} className="break-words">
                  {l}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function CvView() {
  const params = useParams<{ username: string }>();
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const { currentUser } = useApp();
  useEngagementVersion();
  const remote = useRemoteProfile((params.username ?? "").toLowerCase(), isClient);
  if (!isClient || remote === "loading") return <div className="h-[900px] rounded-[20px] bg-ink/5" aria-busy="true" />;

  const user = findUserByHandle(params.username ?? "");
  if (!user) {
    return (
      <div className="rounded-[20px] bg-white p-8 ring-1 ring-ink/10">
        <h1 className="font-display text-[28px] font-semibold">No CV here</h1>
        <p className="mt-2 text-ink-soft">We couldn&apos;t find that profile.</p>
      </div>
    );
  }

  const own = currentUser?.id === user.id;
  const cv = buildCv(user, window.location.origin, own ? "owner" : "public");
  const fileBase = `${user.name.replace(/\s+/g, "-")}-CV`;

  const downloadText = () => {
    const blob = new Blob([cvToText(cv)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileBase}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href={`/u/${params.username}`}
          className="-ml-4 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-paddy hover:bg-paddy-wash"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden /> Profile
        </Link>
        <div className="flex flex-wrap gap-2">
          {own && (
            <Link
              href={currentUser?.role === "earner" ? "/earner/profile" : "/learner/profile"}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
            >
              Edit details
            </Link>
          )}
          <button
            type="button"
            onClick={downloadText}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink cursor-pointer"
          >
            <FileText className="h-4 w-4" aria-hidden /> Download .txt
          </button>
          <button
            type="button"
            onClick={() => {
              const prev = document.title;
              document.title = fileBase;
              window.print();
              document.title = prev;
            }}
            className="press inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden /> Download PDF
          </button>
        </div>
      </div>
      <p className="mt-3 text-[13.5px] text-ink-muted print:hidden">
        ATS-friendly: one column, standard headings, plain text and no tables, so job portals can read every line. Choose
        &ldquo;Save as PDF&rdquo; in the print window.
      </p>

      <article
        className="cv-sheet theme-light mt-6 bg-white px-8 py-10 sm:px-12 text-black shadow-sm ring-1 ring-ink/10"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
        aria-label={`CV of ${cv.name}`}
      >
        <header>
          <h1 className="text-[26px] font-bold leading-tight">{cv.name}</h1>
          <p className="mt-0.5 text-[15px]">{cv.headline}</p>
          <p className="mt-1.5 text-[12.5px] leading-[1.5] text-black/75 break-words">{cv.contact.filter(Boolean).join(" | ")}</p>
        </header>

        <Section title="Summary">
          <p className="text-[13.5px] leading-[1.55]">{cv.summary}</p>
        </Section>
        {cv.skills.length > 0 && (
          <Section title="Skills">
            <p className="text-[13.5px] leading-[1.55]">{cv.skills.join(", ")}</p>
          </Section>
        )}
        {cv.experience.length > 0 && (
          <Section title="Experience">
            <Entries list={cv.experience} />
          </Section>
        )}
        {cv.projects.length > 0 && (
          <Section title="Projects">
            <Entries list={cv.projects} />
          </Section>
        )}
        {cv.certifications.length > 0 && (
          <Section title="Certifications">
            <Entries list={cv.certifications} />
          </Section>
        )}
        {cv.education.length > 0 && (
          <Section title="Education">
            <Entries list={cv.education} />
          </Section>
        )}
        {cv.languages.length > 0 && (
          <Section title="Languages">
            <p className="text-[13.5px] leading-[1.5]">{cv.languages.join(", ")}</p>
          </Section>
        )}
        {cv.achievements.length > 0 && (
          <Section title="Achievements">
            <ul className="list-disc pl-5 text-[13.5px] leading-[1.5]">
              {cv.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Section>
        )}
      </article>
    </>
  );
}

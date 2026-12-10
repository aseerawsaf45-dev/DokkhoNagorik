"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Award, Check, ChevronLeft, Link2, Printer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LogoMark } from "@/components/shared/LogoMark";
import { TRACK_LABEL, getCertificates, useEngagementVersion } from "@/lib/engagement";
import { verifyPath } from "@/lib/certVerify";

const noopSubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const monthLabel = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};
const fmtRating = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

// While this page is printed, only the certificate shows: the dashboard sidebar, top bar and
// floating assistant are hidden without touching the shared layout.
const PRINT_CSS = `
@page { size: A4 landscape; margin: 12mm; }
@media print {
  html, body { background: #fff !important; }
  body * { visibility: hidden !important; }
  .certificate-print, .certificate-print * { visibility: visible !important; }
  .certificate-print { position: absolute; inset: 0 auto auto 0; width: 100%; margin: 0 !important; box-shadow: none !important; }
}
`;

export default function CertificatePage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <CertificateView />
    </Suspense>
  );
}

function Skeleton() {
  return (
    <div className="mx-auto max-w-[960px] space-y-4" aria-busy="true" aria-label="Loading certificate">
      <div className="h-10 w-48 rounded-xl bg-ink/5" />
      <div className="aspect-[1.414] rounded-[20px] bg-ink/5" />
    </div>
  );
}

function CertificateView() {
  const params = useParams<{ id: string }>();
  const { currentUser } = useApp();
  useEngagementVersion();
  const isClient = useIsClient();
  const [copied, setCopied] = useState(false);

  if (!isClient || !currentUser) return <Skeleton />;

  const id = decodeURIComponent(params.id ?? "");
  const cert = getCertificates(currentUser.id).find((c) => c.id === id);

  if (!cert) {
    return (
      <div className="mx-auto max-w-[640px] py-10 text-ink">
        <div className="rounded-[20px] bg-white p-8 ring-1 ring-ink/10">
          <Award className="h-[18px] w-[18px] text-ink-muted" strokeWidth={1.75} aria-hidden />
          <h1 className="mt-3 font-display type-semicondensed text-[28px] font-semibold">Certificate not found</h1>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">
            There is no certificate with this ID on your account. Certificates are issued when your average across
            both of a month&apos;s exams is 7 or more, and they only show for the learner who earned them.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/learner/assessments"
              className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
            >
              Go to assessments
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const issued = new Date(cert.issuedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const verifyUrl = `${window.location.origin}${verifyPath({ ...cert, name: currentUser.name })}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="mx-auto max-w-[960px] pb-12 text-ink">
      <style>{PRINT_CSS}</style>

      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/learner/assessments"
          className="-ml-4 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-paddy hover:bg-paddy-wash"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          Assessments
        </Link>
        <div className="flex flex-wrap gap-2">
        <a
          href={verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold text-paddy ring-1 ring-inset ring-paddy hover:bg-paddy-wash"
        >
          Open validation page
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-paddy" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
          <span role="status">{copied ? "Link copied" : "Copy validation link"}</span>
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="press inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
        >
          <Printer className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          Print or save as PDF
        </button>
        </div>
      </div>

      <article
        aria-label={`Certificate for ${currentUser.name}`}
        className="certificate-print theme-light mt-6 rounded-[20px] bg-white p-3 ring-1 ring-ink/10 print:rounded-none print:ring-0"
      >
        <div className="rounded-[14px] border border-ink/15 px-6 py-10 sm:px-14 sm:py-14">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-paddy">
              <LogoMark className="h-9 w-9" />
              <span className="font-display type-semicondensed text-[22px] font-semibold text-ink">DokkhoNagorik</span>
            </div>
            <p className="text-right text-[13px] text-ink-muted">
              Certificate ID
              <span className="block font-mono text-[12.5px] text-ink-soft break-all">{cert.id}</span>
            </p>
          </div>

          <div className="mt-12 sm:mt-16">
            <p className="text-[15px] text-ink-muted">Certificate of skill</p>
            <h1 className="mt-2 font-display type-semicondensed text-[clamp(36px,6vw,60px)] leading-[1.02] font-semibold text-balance">
              {currentUser.name}
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-ink-soft">
              passed both monthly exams of the {TRACK_LABEL[cert.track]} track for {monthLabel(cert.month)}, with an
              average rating of {fmtRating(cert.rating)} out of 10.
            </p>
          </div>

          <dl className="mt-12 border-t border-ink/15 pt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div>
              <dt className="text-[13px] text-ink-muted">Track</dt>
              <dd className="mt-1 text-[15.5px] font-semibold">{TRACK_LABEL[cert.track]}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Month</dt>
              <dd className="mt-1 text-[15.5px] font-semibold">{monthLabel(cert.month)}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Rating</dt>
              <dd className="mt-1 text-[15.5px] font-semibold tabular-nums">{fmtRating(cert.rating)}/10</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Issued</dt>
              <dd className="mt-1 text-[15.5px] font-semibold">{issued}</dd>
            </div>
          </dl>

          <p className="mt-10 text-[12.5px] leading-relaxed text-ink-muted">
            Issued automatically by DokkhoNagorik when a learner averages 7 or more across a month&apos;s two timed exams.
            Check it at <span className="break-all text-ink-soft">{verifyUrl}</span>
          </p>
        </div>
      </article>
    </div>
  );
}

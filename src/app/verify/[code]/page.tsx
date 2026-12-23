"use client";

import { Suspense, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BadgeCheck, ShieldAlert, ShieldX } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { TRACK_LABEL } from "@/lib/engagement";
import { verifyCert } from "@/lib/certVerify";

const noopSubscribe = () => () => {};
const shell = "mx-auto w-full max-w-[760px] px-5 sm:px-8";

const monthLabel = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};

export default function VerifyPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className={`${shell} flex-1 pt-32 pb-20`}>
        <Suspense fallback={<div className="h-80 rounded-[28px] bg-ink/5" aria-busy="true" />}>
          <Result />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}

function Result() {
  const params = useParams<{ code: string }>();
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!isClient) return <div className="h-80 rounded-[28px] bg-ink/5" aria-busy="true" />;

  const result = verifyCert(params.code ?? "");

  if (result.status !== "valid") {
    const tampered = result.status === "tampered";
    const Icon = tampered ? ShieldAlert : ShieldX;
    return (
      <div className="glass-strong rounded-[28px] p-8 sm:p-10">
        <div className="relative z-[2]">
          <Icon className="h-10 w-10 text-shapla" aria-hidden />
          <h1 className="mt-4 font-display type-semicondensed text-[clamp(30px,4vw,42px)] leading-tight font-semibold">
            {tampered ? "This certificate has been changed" : "This isn't a valid certificate link"}
          </h1>
          <p className="mt-3 text-[16.5px] leading-relaxed text-ink-soft">
            {tampered
              ? "The details in this link don't match what DokkhoNagorik issued. Ask the holder for the original link."
              : "The link may be incomplete. Copy the whole link from the certificate and try again."}
          </p>
        </div>
      </div>
    );
  }

  const c = result.cert;
  const issued = new Date(c.issuedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="glass-strong rounded-[28px] p-8 sm:p-10">
      <div className="relative z-[2]">
        <p className="inline-flex items-center gap-2 rounded-full bg-paddy px-4 py-1.5 text-[14px] font-semibold text-white">
          <BadgeCheck className="h-4 w-4" aria-hidden /> {c.id.startsWith("cert-demo-") ? "Sample certificate" : "Valid certificate"}
        </p>
        <p className="mt-6 text-[15px] text-ink-muted">Issued by DokkhoNagorik to</p>
        <h1 className="mt-1 font-display type-semicondensed text-[clamp(34px,5vw,54px)] leading-[1.02] font-semibold">{c.name}</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink-soft max-w-[56ch]">
          for passing both monthly exams of the {TRACK_LABEL[c.track]} track in {monthLabel(c.month)}, with an average of{" "}
          {Number.isInteger(c.rating) ? c.rating : c.rating.toFixed(1)} out of 10.
        </p>
        <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-ink/15 pt-6">
          {[
            ["Track", TRACK_LABEL[c.track]],
            ["Month", monthLabel(c.month)],
            ["Rating", `${Number.isInteger(c.rating) ? c.rating : c.rating.toFixed(1)}/10`],
            ["Issued", issued],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] text-ink-muted">{k}</dt>
              <dd className="mt-1 text-[15.5px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[13px] text-ink-muted">
          Certificate ID <span className="font-mono break-all">{c.id}</span>
        </p>
        <p className="mt-8 text-[14px] text-ink-soft">
          Certificates are issued automatically when a learner averages 7 or more across a month&apos;s two timed exams.{" "}
          <Link href="/how-it-works" className="font-medium text-paddy underline underline-offset-4">
            How assessments work
          </Link>
        </p>
      </div>
    </div>
  );
}

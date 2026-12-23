import { CONTACT_EMAIL } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

export const metadata: Metadata = {
  title: "Terms of Service | DokkhoNagorik",
  description:
    "The terms for learning on DokkhoNagorik.",
};

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
const h2 = "font-display type-semicondensed text-[24px] leading-tight font-semibold text-ink";

export default function TermsOfServicePage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />

      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[760px]">
            <p className="text-[15px] text-paddy font-medium">Platform agreement</p>
            <h1 className="mt-3 font-display type-condensed text-[clamp(44px,6vw,80px)] leading-[0.95] font-semibold tracking-[-0.01em]">
              Terms of service
            </h1>
            <p className="mt-4 text-[15px] text-ink-muted">Last updated 23 December 2026</p>
          </div>

          <div className="mt-12 max-w-[820px] glass-strong rounded-[28px] p-6 sm:p-10">
            <div className="relative z-[2] space-y-10 text-[17px] leading-relaxed text-ink-soft">
              <section className="space-y-3">
                <h2 className={h2}>1. Acceptance of terms</h2>
                <p>
                  By accessing or using DokkhoNagorik, you agree to these terms of service. If you use the
                  platform on behalf of a business, you confirm that you have the authority to bind that
                  business to them.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>2. Your work</h2>
                <p>
                  Submit your own work for quizzes, exams, projects and your portfolio. Misrepresenting your identity, plagiarism and automated abuse
                  of assessments are not allowed.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>3. What we don’t promise</h2>
                <p>
                  Learning here is free. Pay and demand figures come from the sources shown beside them and can
                  change. We don&apos;t promise a job, clients or income, and AI answers can be wrong, so check
                  anything important. We don&apos;t handle payments between people.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>4. Contact</h2>
                <p>
                  For support, {CONTACT_EMAIL ? (
                    <>
                      email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-paddy underline-offset-4 hover:underline">
                        {CONTACT_EMAIL}
                      </a>
                    </>
                  ) : (
                    <>
                      contact the{" "}
                      <Link href="/founders" className="font-medium text-paddy underline-offset-4 hover:underline">
                        founding team
                      </Link>
                    </>
                  )}
                  .
                </p>
              </section>

              <div className="pt-8 border-t border-ink/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/privacy"
                  className="text-[15px] font-semibold text-paddy underline-offset-4 hover:underline"
                >
                  Read the privacy policy
                </Link>
                <Link
                  href="/register"
                  className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

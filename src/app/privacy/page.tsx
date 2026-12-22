import { CONTACT_EMAIL } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | DokkhoNagorik",
  description:
    "How DokkhoNagorik collects, uses and protects your personal information, portfolio data and escrow records.",
};

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
const h2 = "font-display type-semicondensed text-[24px] leading-tight font-semibold text-ink";

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />

      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[760px]">
            <p className="text-[15px] text-paddy font-medium">Legal and data protection</p>
            <h1 className="mt-3 font-display type-condensed text-[clamp(44px,6vw,80px)] leading-[0.95] font-semibold tracking-[-0.01em]">
              Privacy policy
            </h1>
            <p className="mt-4 text-[15px] text-ink-muted">Last updated 1 December 2026</p>
          </div>

          <div className="mt-12 max-w-[820px] glass-strong rounded-[28px] p-6 sm:p-10">
            <div className="relative z-[2] space-y-10 text-[17px] leading-relaxed text-ink-soft">
              <section className="space-y-3">
                <h2 className={h2}>1. Information we collect</h2>
                <p>
                  DokkhoNagorik collects the information you give us when you create an account, take a
                  skill check, build portfolio case studies or post a project brief as a business. This
                  includes your name, email address, role (learner, earner or business) and anything you
                  submit for a project.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>2. Where your data is kept</h2>
                <p>
                  In the current version of the app, your session, demo role, roadmap progress and cookie
                  choices are stored in your browser&apos;s{" "}
                  <code className="px-1.5 py-0.5 bg-field rounded text-[15px] text-ink">localStorage</code>.
                  Demo accounts stay there. If you create a real account, your profile and progress are also
                  saved in our database (hosted by Supabase) so they follow you to any device, and your public
                  profile and CV (name, profile link, skills, portfolio, certificates, badges and level) can be
                  opened by anyone with the link. Your email address and identity documents are never public.
                  Signing out removes your data from that browser. We do not sell your personal data to anyone.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>3. How we use information</h2>
                <ul className="list-disc pl-5 space-y-2 marker:text-ink-muted">
                  <li>To match verified earners with relevant business projects</li>
                  <li>To track roadmap progress and skill check scores</li>
                  <li>To verify milestone escrow and keep payout records</li>
                  <li>To keep the platform secure and prevent unauthorised access</li>
                </ul>
              </section>

              <section id="identity-documents" className="space-y-3">
                <h2 className={h2}>4. AI features</h2>
                <p>
                  When you use the AI assistant or ask for AI career advice, what you type, or your survey answers
                  and top career matches, are sent to Google&apos;s Gemini API to write the reply. The career coach
                  also sends your conversation with it and the notes it made about you. We don&apos;t add your account
                  name, email or identity documents. The coach chat is saved privately with your account, never on
                  your public profile, and you can delete it on the coach page. Google processes this under its Gemini API terms. AI
                  replies can be wrong, so check anything important.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>5. Identity documents</h2>
                <p>
                  To get a Verified badge you send a photo or scan of a Bangladeshi student ID card or your national
                  ID (NID) card. We never ask you to type your NID number. One reviewer checks that the name and photo
                  match your account; businesses and other users never see the document.
                </p>
                <p>
                  The document is stored encrypted and deleted 30 days after review. We then keep only the result,
                  the review date and the type of document. In the current prototype nothing is uploaded: only the
                  file name is saved in your browser.{" "}
                  <Link href="/about#verification" className="font-medium text-paddy underline-offset-4 hover:underline">
                    Why we ask for ID
                  </Link>
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>6. Data security and contact</h2>
                <p>
                  All traffic is sent over HTTPS. In the prototype your data stays in your browser, so you can
                  delete it at any time by clearing this site&apos;s data. If you have questions about your
                  data, {CONTACT_EMAIL ? (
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
                  href="/terms"
                  className="text-[15px] font-semibold text-paddy underline-offset-4 hover:underline"
                >
                  Read the terms of service
                </Link>
                <Link
                  href="/register"
                  className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
                >
                  Get started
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

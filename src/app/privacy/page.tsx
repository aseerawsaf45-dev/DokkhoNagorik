import { CONTACT_EMAIL } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | DokkhoNagorik",
  description:
    "How DokkhoNagorik collects, uses and protects your personal information, progress and portfolio.",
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
            <p className="mt-4 text-[15px] text-ink-muted">Last updated 23 December 2026</p>
          </div>

          <div className="mt-12 max-w-[820px] glass-strong rounded-[28px] p-6 sm:p-10">
            <div className="relative z-[2] space-y-10 text-[17px] leading-relaxed text-ink-soft">
              <section className="space-y-3">
                <h2 className={h2}>1. Information we collect</h2>
                <p>
                  DokkhoNagorik collects the information you give us when you create an account, answer
                  the survey, take a quiz or build your portfolio. This includes your name, email address, survey
                  answers, progress and anything you add to your profile, projects or CV. If you continue with Google, Google gives us your name, email address and profile picture link.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>2. Where your data is kept</h2>
                <p>
                  Your session, progress and cookie choices are stored in your browser&apos;s{" "}
                  <code className="px-1.5 py-0.5 bg-field rounded text-[15px] text-ink">localStorage</code>.
                  A sample account stays only there. When you create an account, your profile and progress are also
                  saved in our database (hosted by Supabase) so they follow you to any device, and your public
                  profile and CV (name, profile link, skills, portfolio, certificates, badges and level) can be
                  opened by anyone with the link. Your email address is never public.
                  Signing out removes your data from that browser. We do not sell your personal data to anyone.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>3. How we use information</h2>
                <ul className="list-disc pl-5 space-y-2 marker:text-ink-muted">
                  <li>To suggest careers, skills and lessons that fit you</li>
                  <li>To keep your progress, quiz results and certificates</li>
                  <li>To build your public profile and CV</li>
                  <li>To keep the platform secure and prevent unauthorised access</li>
                </ul>
              </section>

              <section id="ai-features" className="space-y-3">
                <h2 className={h2}>4. AI features</h2>
                <p>
                  When you use the AI assistant or ask for AI career advice, what you type, or your survey answers
                  and top career matches, are sent to Google&apos;s Gemini API to write the reply. The career coach
                  also sends your conversation with it and the notes it made about you. Writing practice sends the
                  message you ask it to check, so leave out passwords and other people&apos;s private details. Talk to clients sends the recording you make to be written down and checked. We don&apos;t keep the recording, only the words and the feedback. Real tasks sends the text and pictures you hand in to be reviewed, and we keep only the text and the review. We don&apos;t add your account
                  name or email. The coach chat, your writing, your speaking feedback and your task work are saved privately with your account, never on
                  your public profile, and you can delete the chat on the coach page. If you chat without an account, the chat stays in your browser, is deleted after a day without use, and moves to your account only if you ask for your plan and sign in. Google processes this under its Gemini API terms. AI
                  replies can be wrong, so check anything important.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className={h2}>5. Data security and contact</h2>
                <p>
                  All traffic is sent over HTTPS. You can clear what is kept in your browser at any time by
                  deleting this site&apos;s data. To delete your account, or if you have questions about your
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

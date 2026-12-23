import type { Metadata } from "next";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { TalkRoom } from "@/components/learner/TalkRoom";

export const metadata: Metadata = {
  title: "Talk to Dokkho AI",
  description: "Tell the AI about yourself in Bangla or English, no account needed. Sign in free to get your career plan and roadmap.",
};

export default function TalkPage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1100px] px-4 pb-16 pt-24 sm:px-6 lg:pt-28">
        <TalkRoom />
      </main>
    </div>
  );
}

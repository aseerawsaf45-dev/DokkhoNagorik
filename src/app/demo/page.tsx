"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { useApp } from "@/context/AppContext";
import { homeFor } from "@/lib/account";
import { mockStore } from "@/lib/mockStore";

const ACCOUNTS = [
  { email: "learner@dokkhonagorik.demo", role: "Learner", text: "A plan, roadmap, quizzes, portfolio and CV already under way." },
  { email: "earner@dokkhonagorik.demo", role: "Earner", text: "Planned: applying for paid projects and tracking milestones." },
  { email: "business@dokkhonagorik.demo", role: "Business", text: "Planned: posting a project, choosing a person and paying by milestone." },
  { email: "admin@dokkhonagorik.demo", role: "Admin", text: "Planned: the moderation team's view." },
];

export default function SampleAccountsPage() {
  const router = useRouter();
  const { currentUser, setCurrentUser, signOut } = useApp();

  const open = async (email: string) => {
    if (currentUser?.cloud) await signOut();
    const user = mockStore.loginAs(email);
    if (!user) return;
    setCurrentUser(user);
    router.push(homeFor(user));
  };

  return (
    <div className="relative flex min-h-screen flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[820px] flex-1 px-5 pt-32 pb-24 sm:px-8">
        <h1 className="font-display type-condensed text-[clamp(40px,6vw,64px)] leading-[0.95] font-semibold">Look around first</h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">
          Open a sample account without signing up. The people, projects and payments inside are examples, and nothing you do
          there leaves this browser.
          {currentUser?.cloud ? " Opening one signs you out of your own account here." : ""}
        </p>
        <ul className="mt-10 grid gap-3">
          {ACCOUNTS.map((a) => (
            <li key={a.email}>
              <button
                type="button"
                onClick={() => void open(a.email)}
                className="group flex w-full cursor-pointer items-center justify-between gap-5 rounded-[20px] bg-white p-5 text-left ring-1 ring-ink/10 hover:ring-paddy/50 sm:p-6"
              >
                <span>
                  <span className="block font-display text-[21px] font-semibold">{a.role}</span>
                  <span className="mt-1 block text-[15px] text-ink-soft">{a.text}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-paddy transition-transform group-hover:translate-x-1" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </main>
      <PublicFooter />
    </div>
  );
}

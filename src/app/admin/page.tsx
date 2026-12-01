"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { RefreshCw } from "lucide-react";
import type { MarketplaceProject, User } from "@/types";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const tabClass = (active: boolean) =>
  `h-10 rounded-[10px] px-4 text-[14px] font-medium transition-colors cursor-pointer ${
    active ? "bg-ink text-white" : "text-ink-soft hover:bg-ink/5"
  }`;

export default function AdminDashboardPage() {
  const { resetDemoData } = useApp();
  const [users, setUsers] = useState<User[]>([]);
  const [projects, setProjects] = useState<MarketplaceProject[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "projects">("overview");

  useEffect(() => {
    setUsers(mockStore.getUsers());
    setProjects(mockStore.getMarketplaceProjects());
  }, []);

  const totalLearners = users.filter((u) => u.role === "learner").length;
  const totalEarners = users.filter((u) => u.hasEarnerProfile || u.role === "earner").length;
  const totalBusinesses = users.filter((u) => u.role === "business").length;
  const totalBudget = projects.reduce((sum, p) => sum + (p.budgetBDT ?? 0), 0);
  const earnerShare =
    totalLearners + totalEarners > 0 ? Math.round((totalEarners / (totalLearners + totalEarners)) * 100) : 0;

  const stats = [
    { label: "Accounts", value: String(users.length), note: "Learners, earners and businesses" },
    {
      label: "Learners and earners",
      value: `${totalLearners} / ${totalEarners}`,
      note: `${earnerShare}% have an earner profile`,
    },
    { label: "Businesses", value: String(totalBusinesses), note: "With a business account" },
    { label: "Briefs listed", value: String(projects.length), note: `${taka(totalBudget)} in total budgets` },
  ];

  const queues = [
    { label: "Reported briefs", value: "None" },
    { label: "Business verification requests", value: "None" },
    { label: "Escrow disputes", value: "None" },
  ];

  return (
    <div className="min-h-screen bg-field text-ink">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="font-display type-semicondensed text-[20px] font-semibold">
            DokkhoNagorik <span className="font-normal text-ink-muted">admin</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden />
              Reset demo data
            </button>
            <Link
              href="/learner"
              className="inline-flex h-10 items-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors"
            >
              Switch to learner
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
            Platform
          </h1>
          <p className="mt-2 text-[15px] text-ink-muted">Figures come from the demo data in this browser</p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-ink/10 border border-ink/10">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-5">
              <dt className="text-[14px] text-ink-muted">{s.label}</dt>
              <dd className="mt-1 font-display type-semicondensed text-[30px] leading-none font-semibold tabular-nums">
                {s.value}
              </dd>
              <dd className="mt-2 text-[13.5px] text-ink-muted">{s.note}</dd>
            </div>
          ))}
        </dl>

        <div role="tablist" aria-label="Admin sections" className="flex flex-wrap gap-1 border-b border-ink/10 pb-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
            className={tabClass(activeTab === "overview")}
          >
            Moderation
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "users"}
            onClick={() => setActiveTab("users")}
            className={tabClass(activeTab === "users")}
          >
            Users <span className="tabular-nums opacity-70">{users.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
            className={tabClass(activeTab === "projects")}
          >
            Briefs <span className="tabular-nums opacity-70">{projects.length}</span>
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-white border border-ink/10 p-6">
              <h2 className="font-display type-semicondensed text-[22px] font-semibold">Moderation queues</h2>
              <ul className="mt-3 divide-y divide-ink/10 text-[15px]">
                {queues.map((q) => (
                  <li key={q.label} className="py-3 flex items-center justify-between gap-4">
                    <span>{q.label}</span>
                    <span className="text-ink-muted">{q.value}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-white border border-ink/10 p-6">
              <h2 className="font-display type-semicondensed text-[22px] font-semibold">Demo data</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                This prototype keeps its data in localStorage. It currently holds {users.length} accounts and{" "}
                {projects.length} briefs. Resetting restores the original seed and clears your changes.
              </p>
              <button
                type="button"
                onClick={resetDemoData}
                className="mt-5 inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
              >
                Reset demo data
              </button>
            </section>
          </div>
        )}

        {activeTab === "users" && (
          <div className="rounded-2xl bg-white border border-ink/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14.5px]">
                <thead className="text-[14px] text-ink-muted border-b border-ink/10">
                  <tr>
                    <th scope="col" className="py-3 px-5 font-medium">Name</th>
                    <th scope="col" className="py-3 px-5 font-medium">Email</th>
                    <th scope="col" className="py-3 px-5 font-medium">Role</th>
                    <th scope="col" className="py-3 px-5 font-medium">Country</th>
                    <th scope="col" className="py-3 px-5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 px-5 font-medium">{u.name}</td>
                      <td className="py-3 px-5 text-ink-muted">{u.email}</td>
                      <td className="py-3 px-5 capitalize">{u.role}</td>
                      <td className="py-3 px-5 text-ink-muted">{u.country}</td>
                      <td className="py-3 px-5 font-medium text-paddy">Active</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="rounded-2xl bg-white border border-ink/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14.5px]">
                <thead className="text-[14px] text-ink-muted border-b border-ink/10">
                  <tr>
                    <th scope="col" className="py-3 px-5 font-medium">Title</th>
                    <th scope="col" className="py-3 px-5 font-medium">Company</th>
                    <th scope="col" className="py-3 px-5 font-medium">Category</th>
                    <th scope="col" className="py-3 px-5 font-medium text-right">Budget</th>
                    <th scope="col" className="py-3 px-5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-5 font-medium">{p.title}</td>
                      <td className="py-3 px-5 text-ink-muted">{p.businessName}</td>
                      <td className="py-3 px-5 text-ink-muted">{p.category}</td>
                      <td className="py-3 px-5 text-right font-semibold tabular-nums whitespace-nowrap">
                        {taka(p.budgetBDT)}
                      </td>
                      <td className="py-3 px-5">
                        {p.status === "completed" ? (
                          <span className="font-medium text-paddy">Completed</span>
                        ) : p.status === "in_progress" ? (
                          <span className="rounded-md bg-[#fbecc4] px-2 py-0.5 font-medium text-[#8a6410]">
                            In progress
                          </span>
                        ) : (
                          <span className="text-ink-soft">Open</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ActiveProject, Transaction } from "@/types";
import { formatDate } from "@/lib/utils";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export default function BusinessPaymentsPage() {
  const { currentUser } = useApp();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeProjects, setActiveProjects] = useState<ActiveProject[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const all = mockStore.getTransactions();
    setTransactions(all.filter((t) => t.userId === currentUser.id || t.userId === "user-business-1"));
    const allAct = mockStore.getActiveProjects();
    setActiveProjects(allAct.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const totalDisbursed = transactions
    .filter((t) => t.type === "spending" && t.status === "completed")
    .reduce((acc, t) => acc + t.amountBDT, 0);

  const heldInEscrow = activeProjects.reduce(
    (sum, p) => sum + p.milestones.filter((m) => m.status !== "approved").reduce((s, m) => s + m.amountBDT, 0),
    0
  );

  return (
    <div className="text-ink space-y-8 pb-10">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
          Payments
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Money you put into escrow for each milestone, and what has been released to earners. Simulated in
          this prototype: no real money moves.
        </p>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/10 border border-ink/10">
        <div className="bg-white p-6">
          <dt className="text-[14px] text-ink-muted">Released to earners</dt>
          <dd className="mt-1 font-display type-semicondensed text-[34px] leading-none font-semibold tabular-nums">
            {taka(totalDisbursed)}
          </dd>
          <dd className="mt-2 text-[14px] text-ink-muted">For milestones you approved</dd>
        </div>
        <div className="bg-white p-6">
          <dt className="text-[14px] text-ink-muted">Held in escrow</dt>
          <dd className="mt-1 font-display type-semicondensed text-[34px] leading-none font-semibold tabular-nums">
            {taka(heldInEscrow)}
          </dd>
          <dd className="mt-2 text-[14px] text-ink-muted">Released only when you approve the milestone</dd>
        </div>
      </dl>

      <section className="rounded-2xl bg-white border border-ink/10 overflow-hidden">
        <div className="px-6 py-5 border-b border-ink/10 flex items-baseline justify-between gap-4">
          <h2 className="font-display type-semicondensed text-[22px] font-semibold">Transactions</h2>
          <span className="text-[14px] text-ink-muted tabular-nums">{transactions.length} records</span>
        </div>

        {transactions.length === 0 ? (
          <p className="px-6 py-5 text-[14px] text-ink-muted">No payments yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14.5px]">
              <thead className="text-[14px] text-ink-muted border-b border-ink/10">
                <tr>
                  <th scope="col" className="py-3 px-6 font-medium">Project</th>
                  <th scope="col" className="py-3 px-6 font-medium">Reference</th>
                  <th scope="col" className="py-3 px-6 font-medium">Date</th>
                  <th scope="col" className="py-3 px-6 font-medium">Status</th>
                  <th scope="col" className="py-3 px-6 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="py-3.5 px-6 font-medium">{t.projectTitle}</td>
                    <td className="py-3.5 px-6 text-ink-muted tabular-nums">{t.reference}</td>
                    <td className="py-3.5 px-6 text-ink-muted whitespace-nowrap">{formatDate(t.date)}</td>
                    <td className="py-3.5 px-6">
                      {t.status === "completed" ? (
                        <span className="font-medium text-paddy">Paid</span>
                      ) : (
                        <span className="rounded-md bg-[#fbecc4] px-2 py-0.5 font-medium text-[#8a6410]">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-right font-semibold tabular-nums whitespace-nowrap">
                      −{taka(t.amountBDT)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

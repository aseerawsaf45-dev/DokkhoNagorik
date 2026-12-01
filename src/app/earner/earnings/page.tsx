"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { Transaction } from "@/types";
import { formatDate } from "@/lib/utils";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export default function EarningsPage() {
  const { currentUser } = useApp();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const all = mockStore.getTransactions();
    setTransactions(all.filter((t) => t.userId === currentUser.id || t.userId === "user-earner-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const cleared = transactions.filter((t) => t.type === "earning" && t.status === "completed");
  const held = transactions.filter((t) => t.type === "earning" && t.status === "pending");
  const totalEarned = cleared.reduce((acc, t) => acc + t.amountBDT, 0);
  const pendingEscrow = held.reduce((acc, t) => acc + t.amountBDT, 0);

  return (
    <div className="text-ink space-y-8">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
          Earnings
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Milestone payouts and money clients have placed in escrow for you. This is a demo, so no real money moves.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-ink/10 p-6">
          <p className="text-[14px] text-ink-muted">Cleared earnings</p>
          <p className="mt-2 font-display type-semicondensed text-[36px] leading-none font-semibold tabular-nums">
            {taka(totalEarned)}
          </p>
          <p className="mt-3 text-[14px] text-ink-soft">
            From {cleared.length} approved milestone{cleared.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-ink/10 p-6">
          <p className="text-[14px] text-ink-muted">Held in escrow</p>
          <p className="mt-2 font-display type-semicondensed text-[36px] leading-none font-semibold tabular-nums">
            {taka(pendingEscrow)}
          </p>
          <p className="mt-3 text-[14px] text-ink-soft">
            Across {held.length} milestone{held.length === 1 ? "" : "s"} awaiting client approval
          </p>
        </div>
      </div>

      <section className="rounded-2xl bg-white border border-ink/10 overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-ink/10">
          <h2 className="font-display type-semicondensed text-[20px] font-semibold">Transactions</h2>
          <span className="text-[14px] text-ink-muted tabular-nums">
            {transactions.length} record{transactions.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[14.5px]">
            <thead className="border-b border-ink/10 text-[14px] text-ink-muted">
              <tr>
                <th className="py-3 px-6 font-medium">Project</th>
                <th className="py-3 px-4 font-medium">Reference</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-6 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-field/60 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-medium">{t.projectTitle}</p>
                    <p className="text-[13.5px] text-ink-muted">Milestone payment</p>
                  </td>
                  <td className="py-4 px-4 text-[14px] text-ink-soft">{t.reference}</td>
                  <td className="py-4 px-4 text-ink-soft whitespace-nowrap">{formatDate(t.date)}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[13px] font-medium whitespace-nowrap ${
                        t.status === "completed"
                          ? "bg-paddy-wash text-paddy"
                          : "bg-[#fbecc4] text-[#8a6410]"
                      }`}
                    >
                      {t.status === "completed" ? "Paid out" : "In escrow"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-semibold tabular-nums whitespace-nowrap">
                    +{taka(t.amountBDT)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

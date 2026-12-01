"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { formatDate } from "@/lib/utils";
import { Bell, CheckCheck, ArrowRight } from "lucide-react";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export default function NotificationsPage() {
  const { notifications, markNotificationsRead } = useApp();

  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[860px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="font-display type-semicondensed text-[clamp(36px,4.6vw,56px)] leading-[1.02] font-semibold">
                  Notifications
                </h1>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-soft max-w-[56ch]">
                  Updates on your roadmap, project applications and escrow payouts.
                </p>
              </div>

              <button
                type="button"
                onClick={markNotificationsRead}
                className="glass glass-button inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-ink"
              >
                <CheckCheck className="w-4 h-4 text-paddy" aria-hidden />
                <span>Mark all as read</span>
              </button>
            </div>

            <div className="mt-10">
              {notifications.length === 0 ? (
                <div className="glass-strong rounded-[28px] p-12 text-center">
                  <div className="relative z-[2]">
                    <Bell className="w-7 h-7 text-ink-muted mx-auto mb-3" aria-hidden />
                    <p className="text-[16px] text-ink-soft">No notifications yet</p>
                  </div>
                </div>
              ) : (
                <ul className="glass-strong rounded-[28px] px-5 sm:px-8 divide-y divide-ink/10">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className="relative z-[2] py-5 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          aria-hidden
                          className={`w-2.5 h-2.5 rounded-full mt-2 shrink-0 ${
                            n.read ? "bg-ink/15" : "bg-paddy"
                          }`}
                        />
                        <div>
                          <h2
                            className={`text-[16px] leading-snug ${
                              n.read ? "font-medium text-ink-soft" : "font-semibold text-ink"
                            }`}
                          >
                            {!n.read && <span className="sr-only">Unread: </span>}
                            {n.title}
                          </h2>
                          <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{n.message}</p>
                          <span className="mt-1.5 block text-[13.5px] text-ink-muted">
                            {formatDate(n.createdAt)}
                          </span>
                        </div>
                      </div>

                      {n.link && (
                        <Link
                          href={n.link}
                          aria-label={`Open: ${n.title}`}
                          className="shrink-0 grid h-10 w-10 place-items-center rounded-full text-paddy hover:bg-paddy-wash transition-colors"
                        >
                          <ArrowRight className="w-4 h-4" aria-hidden />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

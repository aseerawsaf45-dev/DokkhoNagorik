"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { RotateCcw, ChevronDown, Check } from "lucide-react";

export function DemoRoleSwitcher() {
  const { currentUser, switchRole, resetDemoData } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Real accounts have one role; the demo switcher is only for trying the demo accounts.
  if (!currentUser || currentUser.cloud) return null;

  const roles: { role: "learner" | "earner" | "business" | "admin"; label: string; desc: string; email: string }[] = [
    {
      role: "learner",
      label: "Learner",
      desc: "Tanvir Ahmed, studying UI/UX",
      email: "learner@dokkhonagorik.demo"
    },
    {
      role: "earner",
      label: "Earner",
      desc: "Sabbir Hossain, product designer",
      email: "earner@dokkhonagorik.demo"
    },
    {
      role: "business",
      label: "Business",
      desc: "Karnaphuli Courier, Chattogram",
      email: "business@dokkhonagorik.demo"
    },
    {
      role: "admin",
      label: "Admin",
      desc: "Reviews case studies and disputes",
      email: "admin@dokkhonagorik.demo"
    }
  ];

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-50 text-ink">
      <div className="relative">
        {isOpen && (
          <div
            id="demo-role-panel"
            className="glass-strong glass-blur absolute bottom-12 right-0 w-[min(320px,calc(100vw-32px))] rounded-[22px] p-4"
          >
            <div className="relative z-[2]">
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-ink/10">
                <span className="text-[14px] font-semibold">Sample account</span>
                <button
                  type="button"
                  onClick={resetDemoData}
                  title="Put the sample data back as it was"
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] text-ink-muted transition-colors hover:bg-white/70 hover:text-shapla"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  Reset data
                </button>
              </div>

              <p className="text-[13.5px] leading-relaxed text-ink-soft mb-3">
                The people, projects, reviews and payments you see here are examples.
              </p>

              <div className="space-y-1">
                {roles.map((item) => {
                  const isActive = currentUser.role === item.role;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => {
                        switchRole(item.role);
                        setIsOpen(false);
                        if (item.role === "learner") window.location.href = "/learner";
                        else if (item.role === "earner") window.location.href = "/earner";
                        else if (item.role === "business") window.location.href = "/business";
                        else if (item.role === "admin") window.location.href = "/admin";
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left ring-1 ring-inset transition-colors ${
                        isActive ? "bg-paddy-wash ring-paddy/30" : "ring-transparent hover:bg-white/70"
                      }`}
                    >
                      <span>
                        <span className="block text-[14px] font-semibold text-ink">{item.label}</span>
                        <span className="block text-[13px] text-ink-muted mt-0.5">{item.desc}</span>
                      </span>
                      {isActive && <Check className="h-4 w-4 shrink-0 text-paddy" aria-label="Current view" />}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex h-11 items-center justify-center rounded-full bg-paddy text-[14px] font-semibold text-white hover:bg-paddy-deep"
              >
                Create your own account
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="demo-role-panel"
          aria-label={`Sample account: ${currentUser.role} view. Switch account`}
          className="glass-dark glass-blur glass-button inline-flex h-11 sm:h-9 items-center gap-1.5 rounded-full px-3.5 sm:px-3 text-[13px] font-medium"
        >
          <span className="relative z-[2] inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-haldi" aria-hidden />
            <span className="capitalize sr-only sm:not-sr-only">{currentUser.role}<span className="hidden sm:inline"> view</span></span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              aria-hidden
            />
          </span>
        </button>
      </div>
    </div>
  );
}

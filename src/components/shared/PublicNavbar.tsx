"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Menu, X } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";

interface PublicNavbarProps {
  /** Kept for backwards compatibility; no longer rendered. */
  onOpenControls?: () => void;
}

const links = [
  { label: "Skills", href: "/explore-skills" },
  { label: "Roadmaps", href: "/roadmaps" },
  { label: "Showcase", href: "/showcase" },
  { label: "How it works", href: "/how-it-works" },
  { label: "About", href: "/about" },
];

export function Wordmark({ tone = "ink" }: { tone?: "ink" | "field" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark animated={tone === "ink"} className={`h-7 w-7 shrink-0 ${tone === "ink" ? "text-paddy" : "text-field"}`} />
      <span
        className={`font-display type-semicondensed text-[22px] font-semibold tracking-[-0.01em] ${
          tone === "ink" ? "text-ink" : "text-field"
        }`}
      >
        DokkhoNagorik
      </span>
      <span
        lang="bn"
        aria-hidden
        className={`hidden sm:inline font-display text-[14px] ${tone === "ink" ? "text-paddy" : "text-haldi"}`}
      >
        দক্ষ নাগরিক
      </span>
    </span>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function PublicNavbar(_props: PublicNavbarProps) {
  // usePathname is URL data; on dynamic routes it must sit inside Suspense.
  return (
    <Suspense fallback={<NavbarInner pathname="" />}>
      <NavbarWithPath />
    </Suspense>
  );
}

function NavbarWithPath() {
  return <NavbarInner pathname={usePathname()} />;
}

function NavbarInner({ pathname }: { pathname: string }) {
  const { currentUser } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const workspaceHref = currentUser
    ? currentUser.role === "learner"
      ? "/learner"
      : currentUser.role === "earner"
      ? "/earner"
      : currentUser.role === "business"
      ? "/business"
      : "/admin"
    : null;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-5 pointer-events-none">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-field"
      >
        Skip to content
      </a>
      {/* At the top it sits flush; once you scroll it lifts into a floating glass capsule. */}
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-6 rounded-full transition-[max-width,height,margin,padding,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled || open
            ? "glass-strong glass-blur mt-3 h-[60px] max-w-[1180px] px-4 sm:px-6"
            : "mt-0 h-[72px] max-w-[1320px] px-2 sm:px-3 lg:px-7"
        }`}
      >
        <Link href="/" aria-label="DokkhoNagorik home" className="logo-hover relative z-[2] shrink-0 pl-2">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative z-[2] whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                  active ? "bg-white/70 text-paddy shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_2px_8px_-2px_rgb(18_38_30/0.15)]" : "text-ink-soft hover:text-ink hover:bg-white/40"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-[2] flex items-center gap-2">
          <ThemeToggle />
          {workspaceHref ? (
            <Link
              href={workspaceHref}
              className="press hidden sm:inline-flex whitespace-nowrap h-11 items-center rounded-full bg-ink px-5 text-[15px] font-semibold text-field hover:bg-paddy-deep transition-colors"
            >
              Open {currentUser!.role} workspace
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-1">
              <Link href="/login" className="rounded-full px-4 py-2 text-[15px] font-medium text-ink-soft hover:text-ink">
                Sign in
              </Link>
              <Link
                href="/register"
                className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep transition-colors"
              >
                Get started
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="press lg:hidden grid h-11 w-11 place-items-center rounded-full text-ink bg-white/60 shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] cursor-pointer"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)} className="glass-strong glass-blur pointer-events-auto settle-in lg:hidden mx-auto mt-2 max-w-[1180px] rounded-[28px] px-5 sm:px-8 pb-6 pt-2">
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative z-[2] border-b border-ink/10 py-4 font-display text-[22px] font-semibold text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="relative z-[2] mt-6 grid grid-cols-2 gap-3">
            {workspaceHref ? (
              <Link
                href={workspaceHref}
                className="col-span-2 inline-flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-field"
              >
                Open workspace
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex h-12 items-center justify-center rounded-full ring-1 ring-inset ring-ink/25 text-[15px] font-semibold text-ink"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-paddy text-[15px] font-semibold text-white"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isSample } from "@/lib/sample";
import { roleReady } from "@/lib/account";
import { useApp } from "@/context/AppContext";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";
import { AccountStatus } from "./AccountStatus";
import { AccountMenu } from "./AccountMenu";
import {
  Compass,
  Map,
  BookOpen,
  FolderGit2,
  Briefcase,
  Target,
  Search,
  Wallet,
  Star,
  Users,
  Settings,
  UserRound,
  PlusCircle,
  FileCheck2,
  ShieldCheck,
  Bell,
  Menu,
  X,
  TrendingUp,
  LayoutDashboard,
  Route,
  ClipboardCheck,
  Medal,
  CalendarDays,
  FileText,
  Trophy,
  ThumbsUp,
  Sparkles,
  MessageCircle,
  PenLine,
  Mic,
  type LucideIcon,
} from "lucide-react";

interface SidebarProps {
  role: "learner" | "earner" | "business" | "admin";
}

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  highlight?: boolean;
}

interface NavSection {
  label?: string;
  items: NavItem[];
}

const roleLabel: Record<SidebarProps["role"], string> = {
  learner: "Learner",
  earner: "Earner",
  business: "Business",
  admin: "Admin",
};

const SAMPLE_ONLY = new Set(["/learner/become-earner", "/learner/featured", "/showcase", "/challenges"]);

const learnerNav: NavSection[] = [
  {
    items: [
      { label: "Overview", href: "/learner", icon: LayoutDashboard },
      { label: "Career coach", href: "/learner/coach", icon: MessageCircle, highlight: true },
      { label: "Your plan", href: "/learner/plan", icon: Route },
      { label: "Opportunities", href: "/learner/opportunities", icon: Sparkles },
      { label: "Careers", href: "/learner/careers", icon: Target },
      { label: "Timeline", href: "/learner/timeline", icon: CalendarDays },
      { label: "Roadmap", href: "/learner/roadmap", icon: Map },
      { label: "Skills to add", href: "/learner/domains", icon: Compass },
      { label: "Resources", href: "/learner/resources", icon: BookOpen },
    ],
  },
  {
    label: "Build proof",
    items: [
      { label: "Real tasks", href: "/learner/practice", icon: FolderGit2 },
      { label: "Writing practice", href: "/learner/writing", icon: PenLine },
      { label: "Talk to clients", href: "/learner/speaking", icon: Mic },
      { label: "Client messages", href: "/client-messages", icon: MessageCircle },
      { label: "Set up as an earner", href: "/onboarding/earner", icon: TrendingUp },
      { label: "Portfolio", href: "/learner/portfolio", icon: Briefcase },
      { label: "My CV", href: "/learner/cv", icon: FileText },
      { label: "Become an earner", href: "/learner/become-earner", icon: TrendingUp, highlight: true },
    ],
  },
  {
    label: "Stay on track",
    items: [
      { label: "Assessments", href: "/learner/assessments", icon: ClipboardCheck },
      { label: "Ranking", href: "/learner/ranking", icon: Medal },
      { label: "Featured", href: "/learner/featured", icon: Star },
      { label: "Showcase", href: "/showcase", icon: ThumbsUp },
      { label: "Challenges", href: "/challenges", icon: Trophy },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Profile and CV", href: "/learner/profile", icon: UserRound },
      { label: "Settings", href: "/learner/settings", icon: Settings },
    ],
  },
];

const earnerNav: NavSection[] = [
  {
    items: [
      { label: "Overview", href: "/earner", icon: LayoutDashboard },
      { label: "Find projects", href: "/earner/find-projects", icon: Search },
      { label: "Recommended", href: "/earner/recommended", icon: Target },
      { label: "Client messages", href: "/client-messages", icon: PenLine, highlight: true },
      { label: "Applications", href: "/earner/applications", icon: FileCheck2 },
      { label: "Active contracts", href: "/earner/active-projects", icon: FolderGit2 },
    ],
  },
  {
    label: "Profile and pay",
    items: [
      { label: "Portfolio", href: "/earner/portfolio", icon: Briefcase },
      { label: "Earnings", href: "/earner/earnings", icon: Wallet },
      { label: "Reviews", href: "/earner/reviews", icon: Star },
      { label: "Squads", href: "/earner/teams", icon: Users },
    ],
  },
  {
    label: "Get noticed",
    items: [
      { label: "Showcase", href: "/showcase", icon: ThumbsUp },
      { label: "Challenges", href: "/challenges", icon: Trophy },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Profile and CV", href: "/earner/profile", icon: UserRound },
      { label: "Settings", href: "/earner/settings", icon: Settings },
    ],
  },
];

const businessNav: NavSection[] = [
  {
    items: [
      { label: "Overview", href: "/business", icon: LayoutDashboard },
      { label: "Post a project", href: "/business/post-project", icon: PlusCircle, highlight: true },
      { label: "Manage projects", href: "/business/projects", icon: FolderGit2 },
      { label: "Browse earners", href: "/business/browse-earners", icon: Search },
      { label: "Applications", href: "/business/applications", icon: FileCheck2 },
      { label: "Escrow and payments", href: "/business/payments", icon: Wallet },
    ],
  },
  { label: "Account", items: [{ label: "Settings", href: "/business/settings", icon: Settings }] },
];

const adminNav: NavSection[] = [
  {
    items: [
      { label: "Overview", href: "/admin", icon: TrendingUp },
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Project moderation", href: "/admin/projects", icon: FolderGit2 },
      { label: "Verification queue", href: "/admin/disputes", icon: ShieldCheck },
    ],
  },
];

const navByRole: Record<SidebarProps["role"], NavSection[]> = {
  learner: learnerNav,
  earner: earnerNav,
  business: businessNav,
  admin: adminNav,
};

function Wordmark() {
  return (
    <Link href="/" className="logo-hover inline-flex items-center gap-2 font-display type-semicondensed text-[19px] font-semibold leading-none text-ink">
      <LogoMark animated className="h-6 w-6 shrink-0 text-paddy" />
      DokkhoNagorik
    </Link>
  );
}

function NotificationsLink({ unreadCount }: { unreadCount: number }) {
  return (
    <Link
      href="/notifications"
      aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
      title="Notifications"
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-ink-muted transition-colors hover:bg-field hover:text-ink"
    >
      <Bell className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      {unreadCount > 0 && (
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-shapla ring-2 ring-white" />
      )}
    </Link>
  );
}

// usePathname is URL data: on dynamic routes it must sit inside Suspense, so the
// fallback renders the same sidebar without an active item.
export function DashboardSidebar({ role }: SidebarProps) {
  return (
    <Suspense fallback={<SidebarInner role={role} pathname="" />}>
      <SidebarWithPath role={role} />
    </Suspense>
  );
}

function SidebarWithPath({ role }: SidebarProps) {
  return <SidebarInner role={role} pathname={usePathname()} />;
}

function SidebarInner({ role, pathname }: SidebarProps & { pathname: string }) {
  const { currentUser, unreadCount } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sections that only have sample data stay out of a real account's menu.
  // Client messages is for earners: real accounts see it once their earner profile is set up.
  const sample = isSample(currentUser);
  const earner = Boolean(currentUser && roleReady(currentUser, "earner"));
  const hidden = (href: string) =>
    role === "learner" && href === "/client-messages" ? sample || !earner : role === "learner" && href === "/onboarding/earner" ? sample || earner : !sample && SAMPLE_ONLY.has(href);
  const sections = navByRole[role].map((s) => ({ ...s, items: s.items.filter((it) => !hidden(it.href)) }));

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between border-b border-ink/10 bg-white px-4">
        <Wordmark />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <NotificationsLink unreadCount={unreadCount} />
          <AccountMenu />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-ink-soft transition-colors hover:bg-field"
          >
            {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-ink/30 lg:hidden" />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col border-r border-ink/10 bg-white transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Wordmark />
          <span className="text-[12.5px] text-ink-muted">{roleLabel[role]}</span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {sections.map((section, i) => (
            <div key={section.label ?? i} className={i === 0 ? "pt-2" : "pt-6"}>
              {section.label && (
                <p className="px-3 pb-2 text-[12.5px] font-medium text-ink-muted">{section.label}</p>
              )}
              <ul className="flex flex-col gap-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex h-9 items-center gap-2.5 rounded-[10px] px-3 text-[14px] transition-colors ${
                          isActive
                            ? "bg-paddy-wash font-medium text-paddy-deep"
                            : item.highlight
                            ? "font-medium text-paddy hover:bg-field"
                            : "text-ink-soft hover:bg-field hover:text-ink"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-paddy-deep" : item.highlight ? "text-paddy" : "text-ink-muted"
                          }`}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-ink/10 p-3">
          <div className="flex items-center gap-1">
            <div className="min-w-0 flex-1">
              <AccountMenu variant="sidebar" />
            </div>
            <ThemeToggle />
            <NotificationsLink unreadCount={unreadCount} />
          </div>
          <AccountStatus />
        </div>
      </aside>
    </>
  );
}

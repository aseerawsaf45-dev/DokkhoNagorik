import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { DemoRoleSwitcher } from "@/components/shared/DemoRoleSwitcher";
import { CloudSync } from "@/components/shared/CloudSync";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import { AmbientBackdrop, MotionEngine } from "@/components/motion/MotionEngine";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { Suspense } from "react";
import { THEME_SCRIPT } from "@/lib/themeScript";

// Anek Bangla (SIL Open Font License, so self-hosting is allowed) is served from our own files in
// three parts, each limited to its characters, so a page only downloads what its text needs:
// English (99 KB, all weights and widths, preloaded), accented Latin (5 KB) and Bangla (156 KB,
// weights only, not preloaded). Google's copy bundles a 437 KB Bangla file that browsers picked up
// even when the smaller one was enough, so it is no longer used.
const anek = localFont({
  src: "./fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "100 800",
  display: "swap",
  declarations: [
    { prop: "font-stretch", value: "75% 125%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

const anekLatinExt = localFont({
  src: "./fonts/anek-latin-ext.woff2",
  variable: "--font-anek-ext",
  weight: "100 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "75% 125%" },
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",
    },
  ],
});

const anekBangla = localFont({
  src: "./fonts/anek-bangla-bengali.woff2",
  variable: "--font-anek-bn",
  weight: "100 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+951-952,U+964-965,U+980-9FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1,U+11DF0-11DF1",
    },
  ],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dokkho-nagorik.kirohan96.workers.dev"),
  title: {
    default: "DokkhoNagorik | AI-guided digital career skills",
    template: "%s | DokkhoNagorik",
  },
  description:
    "Bangladesh's AI-guided platform for digital career skills: a career that fits you, a step-by-step roadmap with free resources, badges, verified certificates and an ATS-friendly CV.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DokkhoNagorik",
    title: "DokkhoNagorik | AI-guided digital career skills",
    description:
      "Bangladesh's AI-guided platform for digital career skills: a career that fits you, a step-by-step roadmap with free resources, badges, verified certificates and an ATS-friendly CV.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DokkhoNagorik | AI-guided digital career skills",
    description:
      "Bangladesh's AI-guided platform for digital career skills: a career that fits you, a step-by-step roadmap with free resources, badges, verified certificates and an ATS-friendly CV.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C6B48",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Arm reveal animations before first paint so content never flashes in, then hides. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('motion')" }} />
        {/* Apply the saved or system colour theme before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body
        className={`${anek.variable} ${anekLatinExt.variable} ${anekBangla.variable} ${instrument.variable} ${jetbrainsMono.variable} antialiased min-h-screen text-ink`}
      >
        <AmbientBackdrop />
        <MotionEngine />
        <AppProvider>
          {children}
          <Suspense fallback={null}>
            <AssistantWidget />
          </Suspense>
          <DemoRoleSwitcher />
          <CookieConsentBanner />
          <CloudSync />
        </AppProvider>
      </body>
    </html>
  );
}

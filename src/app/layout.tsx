import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { DemoRoleSwitcher } from "@/components/shared/DemoRoleSwitcher";
import { CloudSync } from "@/components/shared/CloudSync";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import { AmbientBackdrop, MotionEngine } from "@/components/motion/MotionEngine";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { Suspense } from "react";
import { THEME_SCRIPT } from "@/lib/themeScript";

const anek = Anek_Bangla({
  variable: "--font-anek",
  subsets: ["latin", "bengali"],
  axes: ["wdth"],
  display: "swap",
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dokkhonagorik.io"),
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
        className={`${anek.variable} ${instrument.variable} ${jetbrainsMono.variable} antialiased min-h-screen text-ink`}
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

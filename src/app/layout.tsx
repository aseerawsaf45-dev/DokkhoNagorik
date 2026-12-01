import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { DemoRoleSwitcher } from "@/components/shared/DemoRoleSwitcher";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import { AmbientBackdrop, MotionEngine } from "@/components/motion/MotionEngine";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { Suspense } from "react";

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
    default: "DokkhoNagorik | A Skill-to-Income Ecosystem",
    template: "%s | DokkhoNagorik",
  },
  description:
    "Learn a skill, prove it on real briefs, and get paid through milestone escrow by Bangladeshi businesses. Payouts to bKash, Nagad or your bank.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DokkhoNagorik",
    title: "DokkhoNagorik | A Skill-to-Income Ecosystem",
    description:
      "Learn a skill, prove it on real briefs, and get paid through milestone escrow by Bangladeshi businesses. Payouts to bKash, Nagad or your bank.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DokkhoNagorik | A Skill-to-Income Ecosystem",
    description:
      "Learn a skill, prove it on real briefs, and get paid through milestone escrow by Bangladeshi businesses. Payouts to bKash, Nagad or your bank.",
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
        </AppProvider>
      </body>
    </html>
  );
}

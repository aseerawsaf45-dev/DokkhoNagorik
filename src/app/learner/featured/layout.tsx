import type { Metadata } from "next";
import { SampleOnly } from "@/components/shared/SampleOnly";

export const metadata: Metadata = { robots: { index: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SampleOnly inside>{children}</SampleOnly>;
}

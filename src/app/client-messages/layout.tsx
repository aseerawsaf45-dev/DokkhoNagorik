import type { Metadata } from "next";
import { EarnerOnly } from "@/components/earner/EarnerOnly";

export const metadata: Metadata = { title: "Client messages", robots: { index: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <EarnerOnly>{children}</EarnerOnly>;
}

import type { Metadata } from "next";
import { ProfileEditor } from "@/components/profile/ProfileEditor";

export const metadata: Metadata = { title: "Profile and CV" };

export default function Page() {
  return <ProfileEditor />;
}

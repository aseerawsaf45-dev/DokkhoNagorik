import type { MetadataRoute } from "next";
import { CAREER_PATHS } from "@/lib/paths";
import { publicRoadmaps } from "@/lib/roadmaps";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dokkhonagorik.vercel.app";
  const now = new Date();

  const publicRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/roadmaps", priority: 0.9, changeFrequency: "weekly" as const },
    ...CAREER_PATHS.map((p) => ({ path: `/careers/${p.id}`, priority: 0.8, changeFrequency: "monthly" as const })),
    ...publicRoadmaps.map((r) => ({ path: `/roadmaps/${r.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/explore-skills", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/for-businesses", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/login", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/register", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

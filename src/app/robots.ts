import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dokkhonagorik.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/how-it-works", "/explore-skills", "/for-businesses", "/about", "/privacy", "/terms"],
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

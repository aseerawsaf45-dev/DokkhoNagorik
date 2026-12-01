import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DokkhoNagorik",
    short_name: "DokkhoNagorik",
    description: "Skill checks, roadmaps and escrow-funded projects for designers and developers in Bangladesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#EEF2EC",
    theme_color: "#1C6B48",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Cloudflare Workers build of DokkhoNagorik (test branch). No extra cache store yet: pages that
// Next.js prerenders are served as static assets, everything else runs in the Worker.
// Read by next.config.ts: this file is loaded before the adapter runs `next build`, and the build
// inherits this process's environment.
process.env.DOKKHO_TARGET = "cloudflare";

export default defineCloudflareConfig({});

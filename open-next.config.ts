import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Cloudflare Workers build of DokkhoNagorik.
// Pages are built once at deploy time and stored with the site's static files. Cache interception
// serves them from there without starting the Next.js server. Without it every visit rebuilt the
// page, which passed the free plan's CPU limit (error 1102) with only four visitors at once.
// This store is read-only, so pages change only when we deploy: don't use `revalidate`.
// Read by next.config.ts: this file is loaded before the adapter runs `next build`, and the build
// inherits this process's environment.
process.env.DOKKHO_TARGET = "cloudflare";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

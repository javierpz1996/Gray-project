import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

/**
 * Caché de Next en Cloudflare:
 * - R2 guarda el incremental cache (ISR / `use cache`).
 * - DO Queue deduplica revalidaciones por tiempo (`cacheLife`).
 * - D1 guarda los tags para `updateTag` / `revalidatePath` del panel.
 *
 * `enableCacheInterception` queda desactivado porque el sitio usa PPR
 * (`cacheComponents: true`) y la interceptación de caché no es compatible.
 */
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, {
    mode: "long-lived",
  }),
  queue: doQueue,
  tagCache: d1NextTagCache,
  enableCacheInterception: false,
});

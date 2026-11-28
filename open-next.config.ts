import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  // Time-based ISR (`revalidate = 600` on the hot board) regenerates through
  // this queue. Without it the adapter's default dummy queue throws
  // "Dummy queue is not implemented" on every stale hit, so the page keeps
  // serving the build-time HTML forever.
  queue: doQueue,
});

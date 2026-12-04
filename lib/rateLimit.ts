interface RateLimitOptions {
  limit: number
  windowMs: number
}

// Best-effort, in-memory fixed window. On Vercel every serverless instance keeps its own counts,
// so this stops bursts from one client, not a distributed attack — add a Vercel Firewall
// rate-limit rule (or Upstash Redis) for a hard guarantee.
export function createRateLimiter({ limit, windowMs }: RateLimitOptions) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function isRateLimited(key: string): boolean {
    const now = Date.now()
    const entry = hits.get(key)

    if (!entry || entry.resetAt <= now) {
      // Drop expired keys now and then so the map can't grow without bound.
      if (hits.size > 1000) {
        for (const [storedKey, storedEntry] of hits) {
          if (storedEntry.resetAt <= now) hits.delete(storedKey)
        }
      }
      hits.set(key, { count: 1, resetAt: now + windowMs })
      return false
    }

    entry.count += 1
    return entry.count > limit
  }
}

/** Best guess at the client IP behind Vercel's proxy. */
export function getClientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown"
}

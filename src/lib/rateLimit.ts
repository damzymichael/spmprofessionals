const buckets = new Map<string, { count: number; resetAt: number }>()

export function checkRateLimit(key: string, maxRequests = 10, windowMs = 60_000): boolean {
  const now = Date.now()
  const existing = buckets.get(key)
  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  if (existing.count >= maxRequests) {
    return false
  }
  existing.count += 1
  return true
}

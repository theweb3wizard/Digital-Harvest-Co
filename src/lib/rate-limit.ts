const rateMap = new Map<string, { count: number; resetAt: number }>()

setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of rateMap) {
    if (entry.resetAt <= now) rateMap.delete(key)
  }
}, 60_000)

export function rateLimit(key: string, maxAttempts: number = 5, windowMs: number = 60_000): {
  allowed: boolean
} {
  const now = Date.now()
  const entry = rateMap.get(key)

  if (!entry || entry.resetAt <= now) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }

  if (entry.count >= maxAttempts) {
    return { allowed: false }
  }

  entry.count++
  return { allowed: true }
}

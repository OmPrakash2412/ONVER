const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple in-memory rate limiter for auth routes (per IP + action key).
 * For multi-instance production, back this with Upstash Redis / Vercel KV.
 */
export function checkAuthRateLimit(key: string, limit = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : 'local';
}

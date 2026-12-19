/*
 * Lightweight spam protection with no third-party service:
 *  1. Honeypot: a hidden "website" field people never see. Bots that fill it are ignored.
 *  2. Timing: a real person takes more than a couple of seconds to fill in a form.
 *  3. Rate limit: at most a few submissions per visitor per 10 minutes.
 * Suspected bots receive a normal-looking success response, so they learn nothing.
 */

const MIN_ELAPSED_MS = 2000;

export function looksLikeBot(data: { website?: string; elapsedMs?: number }): boolean {
  if (data.website && data.website.trim() !== "") return true;
  if (typeof data.elapsedMs === "number" && data.elapsedMs > 0 && data.elapsedMs < MIN_ELAPSED_MS) return true;
  return false;
}

/*
 * In-memory rate limiter. On Vercel each server instance keeps its own memory, so this is a
 * best-effort brake on abuse rather than a hard guarantee, which is fine at this site's scale.
 */
const WINDOW_MS = 10 * 60 * 1000;
const buckets = new Map<string, number[]>();

export function rateLimited(key: string, limit = 5): boolean {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) buckets.clear(); // never let memory grow without bound
  return recent.length > limit;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

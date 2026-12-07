/**
 * In-memory sliding-window limits for the contact form. The site runs as one
 * Node process (Hostinger), so memory is enough; a restart clears the counts.
 */

const HOUR = 60 * 60 * 1000;
export const LIMIT = {
  /** Messages from one connection. */
  perIp: { max: 5, windowMs: HOUR },
  /** Team emails from the whole site: a ceiling that holds even if IPs are faked. */
  teamEmails: { max: 100, windowMs: HOUR },
  /** Confirmation emails to one address. */
  perAddress: { max: 1, windowMs: 24 * HOUR },
  /** Confirmation emails from the whole site, to protect the sender's reputation. */
  confirmEmails: { max: 50, windowMs: HOUR },
} as const;

const hits = new Map<string, number[]>();
const MAX_KEYS = 10_000;

/** Records a hit and returns true, or returns false (recording nothing) if `key` is over its limit. */
export function take(key: string, { max, windowMs }: { max: number; windowMs: number }, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) prune(now);
  return true;
}

/** Drops keys with no hit in the last day (the longest window). */
function prune(now: number) {
  for (const [key, times] of hits) if (now - times[times.length - 1] >= 24 * HOUR) hits.delete(key);
  // Still too many (a flood of distinct keys): drop the oldest half.
  if (hits.size > MAX_KEYS) [...hits.keys()].slice(0, hits.size / 2).forEach((k) => hits.delete(k));
}

/** For tests only. */
export function resetLimits() {
  hits.clear();
}

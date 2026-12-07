/**
 * In-memory sliding-window limits for the contact form. The site runs as one
 * Node process (Hostinger), so memory is enough; a restart clears the counts.
 */

const HOUR = 60 * 60 * 1000;
export const LIMIT = {
  /** Messages from one connection. */
  perIp: { max: 5, windowMs: HOUR },
  /** Team emails from the whole site, for visitors who passed the bot check (or when it is not set up). */
  teamEmails: { max: 100, windowMs: HOUR },
  /** Team emails from visitors who failed the bot check: a smaller, separate ceiling, so they can't use up the one above. */
  teamEmailsUnverified: { max: 30, windowMs: HOUR },
  /** Confirmation emails to one address. */
  perAddress: { max: 1, windowMs: 24 * HOUR },
  /** Confirmation emails from the whole site, to protect the sender's reputation. */
  confirmEmails: { max: 50, windowMs: HOUR },
} as const;

type Limit = { max: number; windowMs: number };
type Entry = { times: number[]; windowMs: number };

/** Site-wide counters: a handful of fixed keys, never evicted. */
const site = new Map<string, Entry>();
/** Per-connection and per-address counters. Bounded; when full they fail closed (see `take`). */
const visitors = new Map<string, Entry>();
const MAX_KEYS = 20_000;

/**
 * Records a hit and returns true, or returns false (recording nothing) if
 * `key` is over its limit. Keys starting with "site:" are site-wide.
 *
 * When the visitor store is full even after dropping expired entries (a flood
 * of faked addresses), new keys are refused rather than old counters deleted:
 * deleting them would let someone reset a per-address limit by flooding.
 */
export function take(key: string, limit: Limit, now = Date.now()): boolean {
  const store = key.startsWith("site:") ? site : visitors;
  const entry = store.get(key);
  if (!entry && store === visitors && visitors.size >= MAX_KEYS) {
    prune(now);
    if (visitors.size >= MAX_KEYS) return false;
  }
  const times = (entry?.times ?? []).filter((t) => now - t < limit.windowMs);
  if (times.length >= limit.max) {
    store.set(key, { times, windowMs: limit.windowMs });
    return false;
  }
  times.push(now);
  store.set(key, { times, windowMs: limit.windowMs });
  return true;
}

/** Drops visitor entries whose newest hit is outside their own window. */
function prune(now: number) {
  for (const [key, { times, windowMs }] of visitors) if (now - times[times.length - 1] >= windowMs) visitors.delete(key);
}

/** For tests only. */
export function resetLimits() {
  site.clear();
  visitors.clear();
}

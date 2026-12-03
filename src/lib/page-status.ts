import { LAUNCH, facts, type ConfirmKey, type DraftedKey } from "@/data/facts";
import { liveGuides } from "@/data/guides";
import { REGIONS, faqItem, fromBlocks, regionPath } from "@/data/regions";
import { openSlots, type Ctx } from "@/lib/rich";
import { getPageCopy, type PageCopy } from "@/i18n/pages";
import { locales, type Locale } from "@/i18n/config";

/**
 * Draft status for every route: the single source for `noindex` and for the
 * sitemap. A page is a draft while
 *   - any slot in its copy is open (the same resolve() the page renders), or
 *   - one of its gates is not yet answered `true` (promises the copy makes
 *     without a marker, legal sign-off, Arabic review).
 * Unknown paths throw in production builds, so a new route can't silently
 * skip the check.
 */

type Gate = { confirm: ConfirmKey } | { approved: DraftedKey } | { prelaunch: ConfirmKey };

const P = (n: 1 | 2 | 3 | 4 | 5 | 6): Gate => ({ confirm: `promise.p${n}` });
/** Copy that says "we will write to you once" needs a contact form that delivers. */
const DELIVERS: Gate = { prelaunch: "decision.contactDelivers" };

type Entry = {
  copy: (p: PageCopy) => unknown[];
  gates: Gate[];
  /** Other pages this one presents (the Journal lists the guides): a draft among them makes this a draft. */
  lists?: string[];
};

const ROUTES: Record<string, Entry> = {
  "/": { copy: (p) => [p.home, p.cta], gates: [P(1), P(2), P(5), P(6), DELIVERS] },
  "/about": { copy: (p) => [p.about, p.cta], gates: [P(1), P(3), P(4), P(5), P(6), DELIVERS] },
  "/how-it-works": { copy: (p) => [p.howItWorks, p.cta], gates: [P(1), P(2), P(3), DELIVERS] },
  "/where-we-send": {
    copy: (p) => [p.whereWeSend, p.cta],
    gates: [P(1), P(4), { confirm: "sending.regions" }, DELIVERS],
  },
  "/faq": { copy: (p) => [p.faq, p.cta], gates: [P(1), P(2), P(3), P(4), P(6), DELIVERS] },
  "/contact": { copy: (p) => [p.contact], gates: [P(5), DELIVERS] },
  "/privacy-policy": {
    copy: (p) => [p.privacy],
    gates: [{ approved: "privacy.approved" }, { confirm: "privacy.dataMap" }],
  },
  "/terms": { copy: (p) => [p.terms], gates: [{ approved: "terms.approved" }, P(1), P(6)] },
  "/insights": {
    copy: (p) => [p.journal, p.cta],
    gates: [DELIVERS],
    lists: liveGuides().map((g) => `/insights/${g.slug}`),
  },
  /** Region pages present the Where we send payout copy, the home cost copy and some FAQ answers. */
  ...Object.fromEntries(
    REGIONS.map((r): [string, Entry] => [
      regionPath(r),
      {
        copy: (p) => [fromBlocks(r), p.regions.shared, p.regions[r.key], p.whereWeSend.payout, p.home.cost, r.faq.map((ref) => faqItem(p, ref)), p.cta],
        gates: [P(1), P(2), { confirm: "sending.regions" }, DELIVERS],
      },
    ]),
  ),
  ...Object.fromEntries(
    liveGuides().map((g): [string, Entry] => [
      `/insights/${g.slug}`,
      {
        copy: (p) => [p.guides[g.slug], p.cta],
        gates: [
          ...g.promises.map(P),
          ...("requires" in g ? [{ confirm: g.requires }] : []),
          ...("approved" in g ? [{ approved: g.approved }] : []),
          DELIVERS,
        ],
      },
    ]),
  ),
};

const entryFor = (path: string): Entry | undefined => ROUTES[path];

function gateOpen(gate: Gate, ctx: Ctx): string | null {
  if ("confirm" in gate) return ctx.facts.confirm[gate.confirm] === true ? null : `gate:${gate.confirm}`;
  if ("approved" in gate) return ctx.facts.drafted[gate.approved] === true ? null : `gate:${gate.approved}`;
  if (ctx.launch.state === "open") return null;
  return ctx.facts.confirm[gate.prelaunch] === true ? null : `gate:${gate.prelaunch}`;
}

export type PageStatus = { draft: boolean; open: string[] };

/** Draft status of a locale-free path in a language. Tests pass their own ctx. */
export function pageStatus(path: string, locale: Locale, ctx: Ctx = { facts, launch: LAUNCH, locale }): PageStatus {
  const entry = entryFor(path);
  if (!entry) {
    const message = `page-status: no entry for "${path}". Register the route in src/lib/page-status.ts.`;
    if (process.env.NODE_ENV === "production") throw new Error(message);
    console.warn(message);
    return { draft: true, open: ["unregistered"] };
  }
  const open = new Set<string>();
  for (const copy of entry.copy(getPageCopy(locale))) openSlots(copy, ctx, open);
  for (const gate of entry.gates) {
    const o = gateOpen(gate, ctx);
    if (o) open.add(o);
  }
  if (locale !== "en" && ctx.facts.confirm["arabic.reviewed"] !== true) open.add("gate:arabic.reviewed");
  for (const listed of entry.lists ?? []) if (pageStatus(listed, locale, ctx).draft) open.add(`page:${listed}`);
  return { draft: open.size > 0, open: [...open].sort() };
}

/** Every registered path, guides included. */
export const registeredPaths = () => Object.keys(ROUTES);

/** Paths that may be indexed, per language: these, and only these, go in the sitemap. */
export function indexablePaths(paths: string[]): { locale: Locale; path: string }[] {
  return locales.flatMap((locale) => paths.filter((path) => !pageStatus(path, locale).draft).map((path) => ({ locale, path })));
}

/** True while any registered page is a draft in this language (the footer says so). */
export const anyDraft = (locale: Locale) => registeredPaths().some((path) => pageStatus(path, locale).draft);

/** Every page path that could appear in the sitemap. */
export const sitemapPaths = registeredPaths;

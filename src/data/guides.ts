import { facts, type ConfirmKey, type DraftedKey } from "./facts";
import type { ImageKey } from "./images";

/**
 * The Journal: three guides (copy in src/i18n/dictionaries/{en,ar}/guides.ts).
 * `requires`: a decision that must not be false, or the guide is removed
 * everywhere (Guide 1 exists only if Fastrans pays into Bankak).
 * `promises`/`approved`: gates that keep the guide out of search until true.
 */
export const GUIDES = [
  { slug: "send-money-to-bankak-from-abroad", image: "peopleHarbor", requires: "decision.bankak", promises: [3] },
  { slug: "sudanese-pound-exchange-rates", image: "insightRates", promises: [1] },
  { slug: "sudan-sanctions-family-transfers", image: "insightSecurity", promises: [6], approved: "guide3.approved" },
] as const satisfies readonly {
  slug: string;
  image: ImageKey;
  requires?: ConfirmKey;
  promises: readonly (1 | 2 | 3 | 4 | 5 | 6)[];
  approved?: DraftedKey;
}[];

export type Guide = (typeof GUIDES)[number];
export type GuideSlug = Guide["slug"];

/** Guides that exist: a guide whose `requires` decision is false is dropped. */
export const liveGuides = (): Guide[] =>
  GUIDES.filter((g) => !("requires" in g) || facts.confirm[g.requires] !== false);

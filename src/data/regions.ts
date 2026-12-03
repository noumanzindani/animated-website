import type { FillKey } from "./facts";
import type { faq } from "../i18n/dictionaries/en/faq";
import type { PageCopy } from "../i18n/pages";
import type { Block, Rich } from "../lib/rich";

type Groups = (typeof faq)["groups"];
/** "group.item" in the FAQ copy: region pages reuse those answers, so a fact filled once shows everywhere. */
export type FaqRef = { [G in keyof Groups]: `${G & string}.${keyof Groups[G]["items"] & string}` }[keyof Groups];

/**
 * The four sending regions, each with a keyword-exact page
 * (/send-money-to-sudan-from-usa …). Copy: dictionaries/{en,ar}/regions.ts.
 * Countries inside Europe are named only through the "sending.europe" fact.
 */
export const REGIONS = [
  {
    key: "us",
    slug: "send-money-to-sudan-from-usa",
    fact: "sending.us",
    faq: ["cost.usTax", "legal.isLegal", "identity.documents", "identity.limits", "problems.complaint"],
  },
  {
    key: "uk",
    slug: "send-money-to-sudan-from-uk",
    fact: "sending.uk",
    faq: ["legal.isLegal", "legal.held", "identity.documents", "identity.limits", "problems.complaint"],
  },
  {
    key: "canada",
    slug: "send-money-to-sudan-from-canada",
    fact: "sending.canada",
    faq: ["legal.isLegal", "legal.held", "identity.documents", "identity.limits", "problems.complaint"],
  },
  {
    key: "europe",
    slug: "send-money-to-sudan-from-europe",
    fact: "sending.europe",
    faq: ["start.countries", "legal.isLegal", "identity.documents", "identity.limits", "problems.complaint"],
  },
] as const satisfies readonly { key: string; slug: string; fact: FillKey; faq: readonly FaqRef[] }[];

export type Region = (typeof REGIONS)[number];
export type RegionKey = Region["key"];

export const regionPath = (r: Region) => `/${r.slug}` as const;

/** The "Sending from here" section: the region's fact. page-status reads the same blocks. */
export const fromBlocks = (r: Region): Block[] => [{ slot: r.fact }];

/** An FAQ answer reused on a region page. */
export function faqItem(copy: PageCopy, ref: FaqRef): { q: string; a: Rich } {
  const [group, item] = ref.split(".");
  const groups = copy.faq.groups as unknown as Record<string, { items: Record<string, { q: string; a: Rich }> }>;
  return groups[group].items[item];
}

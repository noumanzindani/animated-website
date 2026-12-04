import { LAUNCH, SOCIAL, facts } from "@/data/facts";
import { socialLinks } from "@/lib/social";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { plain, resolve, type Ctx, type Rich } from "@/lib/rich";
import { localePath, type Locale } from "@/i18n/config";

/**
 * schema.org markup (JSON-LD) for search results. Builders are pure so tests
 * can check them. Markup that repeats page copy (FAQ answers, article
 * headlines) is rendered only once the page is out of draft (JsonLd
 * component), so a search result never shows a "To be confirmed" marker.
 */

type Thing = Record<string, unknown>;

const absolute = (locale: Locale, path: string) => {
  const p = localePath(locale, path);
  return `${SITE_URL}${p === "/" ? "" : p}`;
};

/** Escape "<" so data can never close the script element (Next.js JSON-LD guide). */
export const jsonLdString = (data: Thing) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Only confirmed facts: name, URL, logo and the social profiles that are set. No address, licence or contact point until they're real. */
export function organization(social = SOCIAL): Thing {
  const sameAs = socialLinks(social).map((l) => l.href);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Trail of [label, locale-free path], starting after Home. */
export function breadcrumbs(locale: Locale, trail: [string, string][]): Thing {
  const items: [string, string][] = [[SITE_NAME, "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(locale, path),
    })),
  };
}

/** FAQ answers as plain text, resolved the same way the page renders them. */
export function faqPage(locale: Locale, items: { q: string; a: Rich }[], ctx: Ctx = { facts, launch: LAUNCH, locale }): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items
      .map((item) => ({ q: item.q, a: plain(resolve(item.a, ctx)) }))
      .filter((item) => item.a)
      .map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}

export function article(locale: Locale, v: { path: string; headline: string; description: string; image: string }): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: locale,
    headline: v.headline,
    description: v.description,
    image: `${SITE_URL}${v.image}`,
    url: absolute(locale, v.path),
    mainEntityOfPage: absolute(locale, v.path),
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
  };
}

import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";
import { getDictionary, localeMeta, localePath, locales, type Locale } from "@/i18n";

/** Home page title for a locale (also each root layout's default title). */
export const homeTitle = (locale: Locale) => `${SITE_NAME} | ${getDictionary(locale).meta.tagline}`;

/**
 * The share image is the static route app/og.png (a plain route handler, so
 * its URL is stable). One card for both languages: the image renderer's
 * Arabic shaping isn't reliable enough for a brand asset.
 */
const SHARE_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: ${getDictionary("en").meta.tagline}`,
};

/**
 * Per-page metadata with a canonical URL, language alternates (hreflang),
 * and matching Open Graph / Twitter fields. Next merges `openGraph` shallowly
 * (a page's object replaces the layout's), so the shared fields live here.
 */
export function pageMetadata({
  locale,
  title,
  description,
  path,
  type = "website",
}: {
  locale: Locale;
  /** Page title without the site suffix; omit for the home page. */
  title?: string;
  description: string;
  /** Locale-free route path starting with "/" (e.g. "/about"). */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : homeTitle(locale);
  const url = localePath(locale, path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
        "x-default": localePath("en", path),
      },
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      url,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

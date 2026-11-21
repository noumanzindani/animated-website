import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

/** The home page title (also the layout default). */
export const HOME_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter
 * fields. Next merges `openGraph` shallowly (a page's object replaces the
 * layout's), so the shared fields are repeated here instead of in the layout.
 * The share image is the static route app/og.png (a plain route handler, so
 * its URL is stable).
 */
const SHARE_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: ${SITE_TAGLINE}`,
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  /** Page title without the site suffix; omit for the home page. */
  title?: string;
  description: string;
  /** Route path starting with "/", resolved against metadataBase. */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : HOME_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE_NAME,
      url: path,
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

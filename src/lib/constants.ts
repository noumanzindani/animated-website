export const SITE_NAME = "Fastrans";

/**
 * Canonical origin for metadata, the sitemap and robots.txt. Set SITE_URL in
 * the hosting environment once the domain is known. Until then a reserved
 * .example placeholder keeps absolute URLs valid without pointing anywhere real.
 */
export const SITE_URL = (process.env.SITE_URL || "https://fastrans.example").replace(/\/+$/, "");
export const SITE_TAGLINE = "Money, moved with care.";
export const SITE_DESCRIPTION =
  "Fastrans is a money transfer app for sending, receiving and holding money across borders. Sample site: details are illustrative.";

// Placeholder until real contact details are provided (.example is a reserved domain).
export const CONTACT_EMAIL = "hello@fastrans.example";

/** Shown next to sample content. Keep wording consistent site-wide. */
export const SAMPLE_LABEL = "Sample";
export const SAMPLE_NOTICE =
  "This site uses sample content. Figures, quotes and stories are illustrative and do not describe real customers or results.";

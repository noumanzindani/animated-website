export const SITE_NAME = "Fastrans";

/**
 * Canonical origin for metadata, the sitemap and robots.txt. Set SITE_URL in
 * the hosting environment once the domain is known. Until then a reserved
 * .example placeholder keeps absolute URLs valid without pointing anywhere real.
 */
export const SITE_URL = (process.env.SITE_URL || "https://fastrans.example").replace(/\/+$/, "");

// Placeholder until real contact details are provided (.example is a reserved domain).
export const CONTACT_EMAIL = "hello@fastrans.example";

// Tagline, description and sample-content wording are per language: src/i18n/dictionaries.

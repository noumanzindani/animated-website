export const SITE_NAME = "Fastrans";

/**
 * Canonical origin for metadata, the sitemap and robots.txt. Set SITE_URL in
 * the hosting environment once the domain is known. Until then a reserved
 * .example placeholder keeps absolute URLs valid without pointing anywhere real.
 */
export const SITE_URL = (process.env.SITE_URL || "https://fastrans.example").replace(/\/+$/, "");

// The support email is a business fact: src/data/facts.ts ("support.email").

// Tagline, description and sample-content wording are per language: src/i18n/dictionaries.

import { home, cta } from "./dictionaries/en/home";
import { about } from "./dictionaries/en/about";
import { howItWorks } from "./dictionaries/en/how-it-works";
import { whereWeSend } from "./dictionaries/en/where-we-send";
import { faq } from "./dictionaries/en/faq";
import { contact } from "./dictionaries/en/contact";
import { privacy } from "./dictionaries/en/privacy";
import { terms } from "./dictionaries/en/terms";
import { home as arHome, cta as arCta } from "./dictionaries/ar/home";
import { about as arAbout } from "./dictionaries/ar/about";
import { howItWorks as arHowItWorks } from "./dictionaries/ar/how-it-works";
import { whereWeSend as arWhereWeSend } from "./dictionaries/ar/where-we-send";
import { faq as arFaq } from "./dictionaries/ar/faq";
import { contact as arContact } from "./dictionaries/ar/contact";
import { privacy as arPrivacy } from "./dictionaries/ar/privacy";
import { terms as arTerms } from "./dictionaries/ar/terms";
import { guides, journal } from "./dictionaries/en/guides";
import { regions } from "./dictionaries/en/regions";
import { regions as arRegions } from "./dictionaries/ar/regions";
import { guides as arGuides, journal as arJournal } from "./dictionaries/ar/guides";
import type { Locale } from "./config";

/**
 * Page copy with slots, one file per page per language (dictionaries/en/*,
 * dictionaries/ar/*). Kept apart from the interface dictionary so the lawyer
 * and the translator each get one file per page. English files use
 * `satisfies`, never annotations, so the Arabic files must match key for key.
 */
const en = { home, cta, about, howItWorks, whereWeSend, faq, contact, privacy, terms, guides, journal, regions };

export type PageCopy = typeof en;

/** Arabic: a draft by Claude, pending native-speaker review. */
const ar: PageCopy = {
  home: arHome,
  cta: arCta,
  about: arAbout,
  howItWorks: arHowItWorks,
  whereWeSend: arWhereWeSend,
  faq: arFaq,
  contact: arContact,
  privacy: arPrivacy,
  terms: arTerms,
  guides: arGuides,
  journal: arJournal,
  regions: arRegions,
};

const pages: Record<Locale, PageCopy> = { en, ar };

export const getPageCopy = (locale: Locale): PageCopy => pages[locale];

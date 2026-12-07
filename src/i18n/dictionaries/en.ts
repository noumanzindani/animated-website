/**
 * English interface and page copy. The Arabic file (ar.ts) must match this
 * shape exactly (it's typed as `Dictionary`), so a missing translation is a
 * type error, not a blank on the page.
 *
 * Headline arrays are explicit lines: [plain, accent]. The accent part is
 * rendered in <em className="text-accent">.
 * Page copy with fact slots lives in dictionaries/{en,ar}/*.ts (see i18n/pages.ts).
 */
export const en = {
  meta: {
    tagline: "Money, moved with care.",
    notFoundTitle: "Not found",
  },
  common: {
    skipToContent: "Skip to content",
    homeLabel: "Fastrans, home",
    primaryNav: "Primary",
    mainMenu: "Main menu",
    menu: "Menu",
    close: "Close",
    footerNav: "Footer",
    explore: "Explore",
    legal: "Legal",
    /** Visible label of the language switch, in the *other* language. */
    switchLanguage: "العربية",
    /** Accessible name of the language switch. */
    switchLanguageLabel: "العربية: اقرأ هذه الصفحة بالعربية",
    cursor: { view: "View", read: "Read", open: "Open" },
    /** Markers for facts that are still missing (src/data/facts.ts). */
    slots: {
      fill: "To be confirmed",
      confirm: "To be confirmed",
      legal: "Legal review pending",
      counsel: "To be written by counsel",
    },
    /** Notice on pages that are still drafts (src/lib/page-status.ts). */
    draft: {
      label: "Draft.",
      page: "Some details on this page are still to be confirmed. It is hidden from search engines until they are.",
      legal: "This is a plain-language draft for legal review, not a legal document. Do not rely on it.",
      footer: "Draft site. Details marked “To be confirmed” are not yet final.",
    },
    /** Alt text of the official store badges (StoreBadges). */
    stores: { appStore: "Download on the App Store", googlePlay: "Get it on Google Play" },
    /** Footer social links (SOCIAL in facts.ts). Network names stay as the brands write them. */
    social: {
      title: "Follow",
      newTab: "(opens in a new tab)",
      names: { instagram: "Instagram", facebook: "Facebook", x: "X", tiktok: "TikTok", linkedin: "LinkedIn", youtube: "YouTube" },
    },
    /** Hero slideshow controls (HeroSlides). Slide names read "1 of 3". */
    slider: {
      label: "How Fastrans works",
      pause: "Pause slideshow",
      play: "Play slideshow",
      prev: "Previous slide",
      next: "Next slide",
      show: "Show slide",
      of: "of",
    },
    backToTop: "Back to top",
    contents: "On this page",
    lastUpdated: "Last updated",
    lastChecked: "Last checked",
    note: "Note",
  },
  nav: {
    howItWorks: "How it works",
    whereWeSend: "Where we send",
    faq: "FAQ",
    about: "About",
    insights: "Journal",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
  },
  transferCard: {
    label: "Illustration of a transfer in the Fastrans app",
    heading: "Transfer",
    badge: "Illustration",
    initial: "A",
    to: "To Amara",
    relation: "Family",
    steps: ["Payment received", "On its way", "Paid out"],
    complete: "(complete)",
    pending: "(pending)",
  },
  pages: {
    notFound: {
      title: "Page not found",
      eyebrow: "Error 404",
      heading: "This page took a different route.",
      lead: "The address may be mistyped, or the page may have moved. Everything else is right where you left it.",
      home: "Back to home",
      contact: "Contact us",
    },
  },
  form: {
    name: "Name",
    email: "Email",
    topic: "Topic",
    message: "Message",
    topics: {
      notify: "Tell me when it opens",
      transfer: "A transfer",
      account: "My account",
      business: "Fastrans for Business",
      press: "Press",
      complaint: "A complaint",
      other: "Something else",
    },
    /** Shown under the message field when the topic is "Tell me when it opens". */
    messageOptional: "Optional for this topic.",
    country: "Where you would send from",
    /** Shown next to the country label for every topic except "Tell me when it opens". */
    countryOptional: "Optional for this topic.",
    countryChoose: "Choose…",
    countries: {
      us: "United States",
      uk: "United Kingdom",
      canada: "Canada",
      europe: "A country in Europe",
      elsewhere: "Somewhere else",
    },
    consent: "I agree that Fastrans may use these details to reply to my message, as described in the Privacy Policy.",
    submit: "Send message",
    pending: "Checking…",
    footnote: "The form is not connected to an inbox yet: messages are checked but not delivered.",
    honeypot: "Company",
    doneTitle: "Your message looks good.",
    doneBody: ["The form is not connected to an inbox yet, so your message was checked but", "not sent", ". Nobody will receive it yet."],
    sentTitle: "Thank you. Your message is on its way.",
    sentBody: "We have received it and will reply to the email address you gave.",
    sentNotify: "We have your request. We will write to you once, when you can send from your country.",
    /** "Tell me when it opens": Brevo has emailed a confirmation link (double opt-in). */
    confirmTitle: "Almost done. Please check your email.",
    confirmBody: "We have sent you a link. Click it to join the list, and we will write to you once, when you can send from your country.",
    limited: "You have sent several messages in a short time. Please try again in an hour, or email us at the address on this page.",
    failed: "Sorry, your message could not be sent. Please try again in a few minutes, or email us at the address on this page.",
    errors: {
      nameRequired: "Please enter your name.",
      nameTooLong: "Please keep your name under 100 characters.",
      emailInvalid: "Please enter a valid email address.",
      topicRequired: "Please choose a topic.",
      countryRequired: "Please choose where you would send from, so we can tell you when it opens there.",
      messageTooShort: "Please tell us a little more (at least 20 characters).",
      messageTooLong: "Please keep your message under 2,000 characters.",
      consentRequired: "Please agree so we can reply to you.",
    },
  },
};

export type Dictionary = typeof en;

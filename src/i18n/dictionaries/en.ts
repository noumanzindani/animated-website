/**
 * English interface and page copy. The Arabic file (ar.ts) must match this
 * shape exactly (it's typed as `Dictionary`), so a missing translation is a
 * type error, not a blank on the page.
 *
 * Headline arrays are explicit lines: [plain, accent]. The accent part is
 * rendered in <em className="text-accent">.
 * Collections (services, stories, articles, figures, quotes) live in src/data.
 */
export const en = {
  meta: {
    tagline: "Money, moved with care.",
    description:
      "Fastrans is a money transfer app for sending, receiving and holding money across borders. Sample site: details are illustrative.",
    notFoundTitle: "Not found",
  },
  common: {
    sample: "Sample",
    sampleNotice:
      "This site uses sample content. Figures, quotes and stories are illustrative and do not describe real customers or results.",
    skipToContent: "Skip to content",
    homeLabel: "Fastrans, home",
    primaryNav: "Primary",
    mainMenu: "Main menu",
    menu: "Menu",
    close: "Close",
    getEarlyAccess: "Get early access",
    footerNav: "Footer",
    explore: "Explore",
    legal: "Legal",
    privacy: "Privacy",
    footerNote: "Sample site. Not a financial service.",
    /** Visible label of the language switch, in the *other* language. */
    switchLanguage: "العربية",
    /** Accessible name of the language switch. */
    switchLanguageLabel: "اقرأ هذه الصفحة بالعربية",
    cursor: { view: "View", read: "Read", open: "Open" },
    quoteOpen: "“",
    quoteClose: "”",
  },
  nav: {
    about: "About",
    services: "Product",
    projects: "Stories",
    insights: "Journal",
    contact: "Contact",
    privacy: "Privacy Policy",
  },
  hero: {
    eyebrow: "Cross-border money, reconsidered",
    title: ["Money, moved", "with care."],
    lead: "Fastrans is a calmer way to send, receive and hold money across borders, with every detail visible before you commit.",
    secondary: "Explore the product",
    scrollCue: "Scroll to explore",
  },
  transferCard: {
    label: "Illustration of a transfer in the Fastrans app",
    heading: "Transfer",
    badge: "Illustration",
    initial: "A",
    to: "To Amara",
    relation: "Family",
    steps: ["Confirmed", "On its way", "Delivered"],
    complete: "(complete)",
    pending: "(pending)",
  },
  manifesto: {
    eyebrow: "Manifesto",
    /** Split around the two inline photos: [before photo 1, before photo 2, word kept with photo 2, lead-in, accent]. */
    text: [
      "Money is never just money. It is rent and tuition, a birthday",
      "across an ocean, a promise kept to someone far",
      "away",
      "It deserves to be moved",
      "with care.",
    ],
    body: "Fastrans began with a simple question: why does sending money to someone you love still feel like filling in a form for a stranger?",
    link: "Our story",
  },
  about: {
    eyebrow: "About",
    title: "Built for the people between places.",
    body: [
      "Millions of people live with one foot in two places: working in one country, caring for family in another, building businesses that ignore borders.",
      "We design Fastrans for them, with the restraint of a private bank and the ease of the apps they already love.",
    ],
    link: "More about Fastrans",
    caption: "Structure, rhythm, restraint.",
    imageNote: "Sample imagery",
  },
  product: {
    eyebrow: "Product",
    title: "Everything money needs to cross a border.",
    lead: "Four capabilities, one quiet interface. Each is designed to show you more and ask less of you.",
  },
  stories: {
    eyebrow: "Stories",
    title: "Where Fastrans fits.",
    lead: "Three sample stories about the people Fastrans is designed for.",
    all: "All stories",
  },
  security: {
    eyebrow: "Security",
    title: "Trust, designed in.",
    lead: "Protection should reassure, not interrupt. Three principles shape every decision we make.",
    note: "These principles describe design intent, not certified controls.",
  },
  numbers: {
    eyebrow: "In numbers",
    title: "A sense of scale.",
  },
  voices: {
    eyebrow: "Voices",
    title: "What customers say",
  },
  journal: {
    eyebrow: "Journal",
    title: "Notes on money in motion.",
    all: "All articles",
    minRead: "{n} min read",
  },
  begin: {
    eyebrow: "Begin",
    title: ["Ready when", "you are."],
    lead: "Join the early access list, or talk to us about Fastrans for your business.",
    sales: "Talk to sales",
  },
  pages: {
    about: {
      title: "About",
      description: "Why Fastrans exists, and the principles behind it. Sample content.",
      heading: ["Built for the people", "between places."],
      lead: "A money transfer app designed with the restraint of a private bank and the ease of the apps people already love.",
      sampleNote: "This story is illustrative sample content.",
      story: [
        "Fastrans was imagined for the people who live between places: the nurse sending support home, the designer paid by clients on three continents, the studio whose team never shares a time zone.",
        "Their money crosses borders as easily as their lives do. The tools they use rarely reflect that. Costs hide in exchange rates, transfers vanish into processing, and every screen asks for trust without earning it.",
        "We believe moving money should feel considered and calm, the way a well-run private bank feels, without the exclusivity. That belief shapes everything, from the words we choose to the steps we show.",
      ],
    },
    services: {
      title: "Product",
      description: "Send, receive, hold and pay across borders with Fastrans. Sample content.",
      heading: ["Everything money needs to", "cross a border."],
      lead: "Four capabilities, one quiet interface. Each is designed to show you more and ask less of you.",
      eyebrowDetail: "Product · {index}",
      designedFor: "Designed for",
      next: "Next capability",
    },
    projects: {
      title: "Stories",
      description: "Illustrative stories of how people and businesses could use Fastrans. Sample content.",
      heading: ["Where Fastrans", "fits."],
      lead: "Three sample stories about families, independent professionals and growing businesses moving money across borders.",
      sampleNote: "Illustrative scenarios, not real customers or results.",
      eyebrowDetail: "Story · {audience}",
      detailNote: "An illustrative scenario, not a real customer.",
      next: "Next story",
    },
    insights: {
      title: "Journal",
      description: "Guides, essays and product notes on moving money across borders. Sample content.",
      heading: ["Notes on money", "in motion."],
      lead: "Guides, essays and product notes on moving money across borders, written plainly.",
      eyebrowDetail: "Journal · {category}",
      published: "Published",
      readingTime: "Reading time",
      minutes: "{n} minutes",
      next: "Read next",
    },
    contact: {
      title: "Contact",
      description: "Join early access or talk to the Fastrans team. Sample site.",
      heading: ["Let’s", "talk."],
      lead: "Join the early access list, ask about Fastrans for Business, or simply say hello.",
      email: "Email",
      noteTitle: "Please note",
      note: "This is a sample site. The address above is a placeholder, and the form checks your message without sending it.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "Sample privacy policy structure for the Fastrans site. Not a legal document.",
      eyebrow: "Legal",
      lead: "A sample outline. The final policy must be written or reviewed by qualified counsel.",
      sampleNote: "Not a legal document.",
      sections: [
        {
          title: "What this page is",
          body: "This is a sample outline showing the structure a privacy policy would follow on this site. It is not a legal document and makes no commitments on behalf of any company.",
        },
        {
          title: "Information collected",
          body: "A real policy would list each category of information collected, such as contact details submitted through forms, along with the purpose and legal basis for each.",
        },
        {
          title: "How information is used",
          body: "This section would explain how information is used, for example to reply to enquiries, and confirm what it is never used for.",
        },
        {
          title: "Sharing and retention",
          body: "This section would name the types of service providers involved, where data is stored, and how long each category is kept.",
        },
        {
          title: "Your rights",
          body: "This section would describe how to access, correct or delete personal information, and how to contact the responsible team or authority.",
        },
      ],
    },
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
      "early-access": "Early access",
      business: "Fastrans for Business",
      press: "Press",
      other: "Something else",
    },
    consent: "I agree that Fastrans may use these details to reply to my message, as described in the Privacy Policy.",
    submit: "Send message",
    pending: "Checking…",
    footnote: "Sample form: messages are validated but not delivered.",
    honeypot: "Company",
    doneTitle: "Your message looks good.",
    doneBody: ["This is a sample site, so the message was checked but", "not sent", ". Nobody will receive it yet."],
    errors: {
      nameRequired: "Please enter your name.",
      nameTooLong: "Please keep your name under 100 characters.",
      emailInvalid: "Please enter a valid email address.",
      topicRequired: "Please choose a topic.",
      messageTooShort: "Please tell us a little more (at least 20 characters).",
      messageTooLong: "Please keep your message under 2,000 characters.",
      consentRequired: "Please agree so we can reply to you.",
    },
  },
};

export type Dictionary = typeof en;

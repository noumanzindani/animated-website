/**
 * THE ONE PLACE FOR BUSINESS FACTS.
 *
 * Every fee, licence, payout method, company detail and yes/no decision the
 * pages need is listed here. Nothing below is invented: a value stays `null`
 * until the owner supplies it, and while it is `null` the page shows a visible
 * "To be confirmed" marker in its place. Any page with an open marker is
 * hidden from search engines and left out of the sitemap automatically
 * (src/lib/page-status.ts), and appears on its own once its last fact is in.
 *
 * HOW TO FILL A FACT
 *   Language-neutral value (email, number, date, URL):   "support@example.com"
 *   Wording that differs by language:                     { en: "…", ar: "…" }
 *   A longer answer (paragraphs, lists, sub-headings):    [{ p: … }, { ul: [ … ] }, { h: … }]
 *   Dates are ISO: "2027-01-31". They are formatted per language.
 *
 * HOW TO ANSWER A YES/NO (`confirm`)
 *   true   the statement is true; the sentence is shown.
 *   false  it is not true; the sentence (or the "yes" answer) is dropped.
 *   null   not decided yet; a marker is shown and the page stays a draft.
 *
 * HOW LEGAL WORDING WORKS
 *   `drafted`: wording already written, awaiting a lawyer.
 *     null          the draft is shown with a "Legal review pending" marker.
 *     true          counsel approved the draft as it stands; the marker goes.
 *     { en, ar }    counsel's own wording replaces the draft.
 *   `counsel`: nothing is drafted on purpose; a lawyer must write it.
 *     null          a "To be written by counsel" marker is shown.
 *     { en, ar }    counsel's wording is shown.
 *
 * HOW TO LAUNCH
 *   Change LAUNCH to { state: "open", appUrl: "https://…" }. Every "Tell me
 *   when it opens" becomes "Get the app", and present-tense wording replaces
 *   the pre-launch wording. Also fill STORES with the app's store pages: the
 *   official App Store and Google Play badges appear (hero, closing band,
 *   How it works, footer) once LAUNCH is open and the link is in.
 *
 * This file imports nothing, on purpose.
 */

/** A plain string is language-neutral. Use { en, ar } for wording. */
export type Text = string | { en: string; ar: string };

/** Structured facts: paragraphs, lists, sub-headings and links. */
export type FactBlock = { p: Text } | { ul: Text[] } | { h: Text } | { link: `/${string}`; text: Text };

export type FillValue = Text | FactBlock[] | null;
/** Drafted legal wording: null = not reviewed, true = approved as drafted, text = counsel's replacement. */
export type DraftedValue = Text | true | null;
/** Wording only counsel can write: null until counsel supplies it. */
export type CounselValue = Text | null;

export type Launch = { state: "pre-launch" } | { state: "open"; appUrl: `https://${string}` };

export const LAUNCH = { state: "pre-launch" } satisfies Launch as Launch;

/** The app's store pages. A badge shows only when its link is set and LAUNCH is open. */
export type Stores = {
  appStore: `https://apps.apple.com/${string}` | null;
  googlePlay: `https://play.google.com/store/apps/${string}` | null;
};

export const STORES: Stores = { appStore: null, googlePlay: null };

/**
 * Social profiles. A link shows in the footer, and in the search markup
 * (Organization sameAs), only once its full URL is set. Never guess a handle.
 */
export type Social = Record<"instagram" | "facebook" | "x" | "tiktok" | "linkedin" | "youtube", `https://${string}` | null>;

export const SOCIAL: Social = { instagram: null, facebook: null, x: null, tiktok: null, linkedin: null, youtube: null };

const fill = {
  // ── Company ──────────────────────────────────────────────────────────
  /** The real founding story in two or three sentences: who, when, why. */
  "company.story": null,
  /** Legal company name, registration number and registered address. */
  "company.details": null,
  /** Legal company name only (opens the Privacy Policy). */
  "company.legalName": null,
  /** Founders and leadership: real names, roles, a line of experience each. */
  "company.team": null,
  /** How customer money is protected while a transfer is in progress. Needs legal approval (drafted "about.safeguarding"). */
  "company.safeguarding": null,

  // ── Licences ─────────────────────────────────────────────────────────
  /** Short licence and regulator statement for each country you operate in. */
  "licence.statement": null,
  /** Full detail per sending country: licence or registration, regulator, reference number, any licensed partner and its role. */
  "licence.detail": null,

  // ── Sending side ─────────────────────────────────────────────────────
  /** One-line list of sending countries. */
  "sending.countriesShort": {
    en: "You can send from the United States, the United Kingdom, Canada and Europe.",
    ar: "يمكنك الإرسال من الولايات المتحدة والمملكة المتحدة وكندا وأوروبا.",
  },
  /** Full list of sending countries, with US states and Canadian provinces. */
  "sending.countriesFull": null,
  /** United States: states, sending currency, payment methods, limits, licence statement. */
  "sending.us": null,
  /** United Kingdom: sending currency, payment methods, limits, licence statement. */
  "sending.uk": null,
  /** Canada: provinces, sending currency, payment methods, limits, registration statement. */
  "sending.canada": null,
  /** Europe: each country, sending currency, payment methods, limits, licence statement. */
  "sending.europe": null,
  /** Whether the payment account or card must be in the sender's own name. */
  "sending.ownName": null,
  /** How people sign up (email, phone), and whether in the app, on the website or both. */
  "signup.methods": null,
  /** App only, website only, or both. */
  "app.where": null,
  /** The phones and systems the app works on. */
  "app.systems": null,
  /** Whether the app and website are available in Arabic. */
  "app.arabic": null,
  /** Accepted ID documents for each sending country. */
  "id.documents": null,
  /** What the sender needs in total: ID documents, and proof of address if required. */
  "id.youNeed": null,
  /** How long verification usually takes. */
  "id.verificationTime": null,
  /** Whether proof of address or a photo of the face is also required, and how long verification takes. */
  "id.proofAndFace": null,
  /** Whether identity is checked once or repeated, and when. */
  "id.repeat": null,
  /** Payment methods for each sending country. */
  "pay.methods": null,
  /** Limits per transfer and per period for each sending country. */
  "limits.amounts": null,
  /** What the limits depend on, and how to ask for a higher limit. */
  "limits.basis": null,
  /** What a business needs to provide, and how to apply (only if business payments are offered). */
  "business.requirements": null,
  /** Whether business use is allowed and on what terms (Terms). */
  "business.terms": null,

  // ── Sudan side ───────────────────────────────────────────────────────
  /** Each payout method you offer, with one line on how the recipient gets the money. */
  "payout.methods": [
    {
      ul: [
        { en: "Bank account: we pay into your recipient's bank account in Sudan.", ar: "حساب مصرفي: نصرف المبلغ في حساب المستلم المصرفي في السودان." },
        { en: "Bankak: we pay into your recipient's Bankak account, ready to use in the app.", ar: "بنكك: نصرف المبلغ في حساب المستلم على بنكك، جاهزاً للاستخدام في التطبيق." },
      ],
    },
  ],
  /** Short inline list of payout methods ("bank account, mobile banking app or cash pickup"). */
  "payout.methodsShort": {
    en: "Your recipient can be paid into a bank account in Sudan or into their Bankak account.",
    ar: "يمكن صرف المبلغ للمستلم في حساب مصرفي في السودان أو في حسابه على بنكك.",
  },
  /** One short paragraph per payout method: what the recipient does, shows and needs, and any cost on their side. */
  "payout.methodsDetail": null,
  /** To a bank account: which banks, what details are needed, typical time. */
  "payout.bank": null,
  /** To a mobile banking app: which apps. If you pay into Bankak, say so. */
  "payout.mobileApp": null,
  /** Cash pickup: partner, towns with pickup points, the ID the recipient must show, the currency paid. */
  "payout.cashPickup": null,
  /** The states and towns where payout works today, by name. */
  "payout.areas": null,
  /** How often the area list is reviewed, and the date it was last updated. */
  "payout.areasReview": null,
  /** The payout currency or currencies, and one sentence on how your rate is set. */
  "payout.currency": null,
  /** Other countries you can send to, if any. If none: "Today Fastrans sends to Sudan only. We will say here when that changes." */
  "payout.otherCountries": {
    en: "Today Fastrans sends to Sudan only. We will say here when that changes.",
    ar: "يرسل Fastrans اليوم إلى السودان فقط. وسنذكر ذلك هنا عندما يتغير.",
  },
  /** The other countries, as an inline list (only if you send to any). */
  "payout.otherCountriesList": null,
  /** The account types you pay into (only if you do not offer cash pickup). */
  "payout.accountTypes": null,
  /** Towns where cash can be collected. */
  "pickup.towns": null,
  /** What the recipient must show to collect cash. */
  "pickup.show": null,
  /** Payout methods and places where US dollars can be paid out (only if offered). */
  "usd.methods": null,
  /** Details of the South Sudan service (only if offered). */
  "southSudan.details": null,
  /** The recipient details needed for each payout method (name, phone number, account number). */
  "recipient.details": null,
  /** Name rules: Arabic or English letters, how many parts of the name, tolerance for spelling differences. */
  "recipient.nameRules": null,
  /** Whether small spelling differences in the recipient's name are accepted. */
  "recipient.spelling": null,
  /** For each payout method, what the recipient needs: ID, a reference, a smartphone, a connection. */
  "recipient.needs": null,
  /** The documents accepted when the recipient's ID is lost or expired, or a plain statement that none are. */
  "recipient.lostId": null,
  /** Whether the recipient needs a smartphone or internet, by payout method. */
  "recipient.smartphone": null,
  /** The payout method that does not depend on a connection, if you offer one. */
  "recipient.offlineMethod": null,
  /** How long an uncollected payout is held, whether someone else can collect it, what happens afterwards. */
  "recipient.uncollected": null,

  // ── Bankak ───────────────────────────────────────────────────────────
  /** One sentence on what account number is needed for a Bankak payout. */
  "bankak.accountNumber": null,
  /** The closest method you offer, if you do not pay into Bankak. */
  "bankak.closestMethod": null,
  /** One sentence saying plainly that Fastrans pays into Bankak accounts, and from which countries. */
  "bankak.statement": null,
  /** The exact identifier needed, what it is called in the Bankak app, where the recipient finds it, and the name rules. */
  "bankak.identifier": null,
  /** The steps in the Fastrans app for a Bankak payout, with the typical time. */
  "bankak.steps": null,
  /** Your other payout methods, for recipients without Bankak. */
  "bankak.otherMethods": null,

  // ── Money ────────────────────────────────────────────────────────────
  /** Your fee structure in one sentence. */
  "cost.fee": {
    en: "Our fee is 2% of the amount you send.",
    ar: "رسومنا 2% من المبلغ الذي ترسله.",
  },
  /** Say plainly whether your exchange rate includes a margin. */
  "cost.margin": {
    en: "Our exchange rate includes a margin on top of the 2% fee. You see the rate and the exact amount your recipient gets before you pay.",
    ar: "يتضمن سعر الصرف لدينا هامشاً إضافة إلى رسوم 2%. ترى سعر الصرف والمبلغ الدقيق الذي يحصل عليه المستلم قبل أن تدفع.",
  },
  /** One sentence on how your rate is set, and whether it includes a margin. */
  "cost.rateBasis": null,
  /** How Fastrans sets its rate, in two or three plain sentences (rates guide). */
  "cost.rateBasisLong": null,
  /** An honest one or two sentence reason your rate differs from the market rate. */
  "cost.marketDifference": null,
  /** Any taxes collected when the customer pays. */
  "cost.taxes": null,
  /** Whether any Fastrans payment method is affected by the US remittance tax, and how the tax is shown. */
  "cost.usTax": null,
  /** Typical delivery time for each payout method. */
  "time.byMethod": null,
  /** A current, sourced exchange-rate example with its date. Leave null to show the marker; see confirm "guide2.showExample" to drop the sentence. */
  "guide2.example": null,

  // ── When things go wrong ─────────────────────────────────────────────
  /** What the sender can do while a payout is delayed: wait, change payout method, or cancel. */
  "delay.options": null,
  /** Whether a delayed payout is retried automatically, and whether the sender can change method or cancel. */
  "delay.retry": null,
  /** When a transfer can be changed or cancelled, how to do it, and how refunds are returned. */
  "cancel.rules": null,
  /** What can be done about wrong recipient details before the money is paid out. */
  "cancel.wrongDetails": null,
  /** How refunds are returned: method, timeframe, whether the fee is refunded, which rate applies. */
  "refund.rules": null,
  /** What you check when the app says paid out but the recipient has no money, how long it takes, what happens next. */
  "problem.paidOutNotReceived": null,
  /** Complaint email or form, what to include, and how quickly you respond. */
  "complaint.route": null,

  // ── Support ──────────────────────────────────────────────────────────
  /** Support hours and languages, in one line. */
  "support.hoursLanguages": {
    en: "Every day, 08:00 to 02:00 Sudan time, in Arabic and English.",
    ar: "كل يوم، من 08:00 إلى 02:00 بتوقيت السودان، بالعربية والإنجليزية.",
  },
  /** Who answers support questions, and in which languages. */
  "support.who": null,
  /** Support channels (in-app chat, email, phone) with hours. */
  "support.channels": null,
  /** In-app chat and its hours. */
  "support.inApp": null,
  /** Support email address. */
  "support.email": "info@fastransfs.com",
  /** Phone numbers by country and hours. See confirm "support.hasPhone" to remove the line. */
  "support.phone": null,
  /** Support languages. */
  "support.languages": null,
  /** Typical response time. */
  "support.responseTime": null,
  /** Arabic support: through which channels and at what hours (only if offered). */
  "support.arabicChannels": null,
  /** How accounts are protected, such as two-step login. */
  "security.account": null,

  // ── Legal pages ──────────────────────────────────────────────────────
  /** Date the Privacy Policy was last updated (ISO). */
  "privacy.updated": null,
  /** Privacy contact email address. */
  "privacy.email": null,
  /** App permissions requested, analytics tools used, whether calls or chats are recorded. */
  "privacy.appPermissions": null,
  /** How long waiting-list details are kept. */
  "privacy.waitlistRetention": null,
  /** Categories or names of payout partners and banks. */
  "privacy.partners": null,
  /** A short, accurate description of your security measures. No certification unless you hold it. */
  "privacy.security": null,
  /** What the website and app use (cookies and similar), why, and how people change their choice. */
  "privacy.cookies": null,
  /** Minimum age to use Fastrans. */
  "age.minimum": null,
  /** Date the Terms were last updated (ISO). */
  "terms.updated": null,
  /** Contact details for questions about the terms. */
  "terms.contact": null,

  // ── Guides ───────────────────────────────────────────────────────────
  /** Date each guide was last checked (ISO). Review at least every three months. */
  "guide1.checked": null,
  "guide2.checked": null,
  "guide3.checked": null,
} satisfies Record<string, FillValue>;

const confirm = {
  // ── The six standing promises. Each must be true before its pages go live. ──
  /** P1. Before you confirm a transfer, the app shows our fee, our exchange rate and the amount we pay out. */
  "promise.p1": null,
  /** P2. Each transfer has a status you can track: payment received, on its way, paid out. */
  "promise.p2": null,
  /** P3. When a payout is delayed, the app shows it. */
  "promise.p3": null,
  /** P4. We publish the areas of Sudan where we can pay out, and the app stops you before you pay if we cannot reach your recipient. */
  "promise.p4": null,
  /** P5. Support questions are answered by a person, not only by an automated system. */
  "promise.p5": null,
  /** P6. We verify every customer's identity and screen every transfer against sanctions lists. */
  "promise.p6": null,

  // ── Decisions ────────────────────────────────────────────────────────
  /** We serve people living in the United States, the United Kingdom, Canada and Europe. */
  "sending.regions": true,
  /** The contact form really delivers messages (so "we will write to you" is a promise we can keep). */
  "decision.contactDelivers": null,
  /** A native speaker has reviewed the Arabic. Until true, every /ar page stays hidden from search. */
  "arabic.reviewed": null,
  /** Fastrans pays into Bankak. false removes the Bankak guide everywhere. */
  "decision.bankak": true,
  /** Fastrans pays into bank accounts in Sudan. */
  "decision.bankPayout": true,
  /** Fastrans pays into mobile banking apps in Sudan. */
  "decision.mobileAppPayout": true,
  /** Fastrans offers cash pickup in Sudan. */
  "decision.cashPickup": null,
  /** Business payments are supported. */
  "decision.business": null,
  /** Fastrans also sends to countries other than Sudan. */
  "decision.otherCountries": false,
  /** Fastrans sends to South Sudan. */
  "decision.southSudan": null,
  /** Recipients can be paid in US dollars. */
  "decision.usdPayout": null,
  /** Support is offered in Arabic. */
  "decision.arabicSupport": null,
  /** Support is offered by phone (false removes the phone line on Contact). */
  "support.hasPhone": null,
  /** Keep the sourced exchange-rate example sentence in the rates guide (false deletes it). */
  "guide2.showExample": null,

  // ── Statements shown only once confirmed ─────────────────────────────
  /** You can also type the amount you want your recipient to be paid. */
  "confirm.reverseAmount": null,
  /** We send a notification each time the status changes. */
  "confirm.notifications": null,
  /** Creating an account is free. */
  "confirm.accountFree": null,
  /** Your recipient does not need a Fastrans account. */
  "confirm.recipientNoAccount": null,
  /** Fastrans does not charge your recipient. */
  "confirm.noRecipientCharge": null,
  /** The rate is fixed for that transfer once you pay. */
  "confirm.rateFixed": null,
  /** Fastrans staff will never ask for your password or login code. */
  "confirm.neverAskPassword": null,
  /** We do not send your identity documents to Sudan. */
  "confirm.noDocsToSudan": null,
  /** We collect a photo of your face, used to check it matches your ID. */
  "confirm.faceData": null,
  /** Card details are handled by our payment provider and are not stored by us. */
  "confirm.cardData": null,
  /** We collect approximate location, used to prevent fraud. */
  "confirm.location": null,
  /** We do not sell your personal information or share it for advertising. */
  "confirm.noSale": null,
  /** Before you confirm, we show when we expect the money to be available. */
  "confirm.availabilityTime": null,
  /** Every list in the Privacy Policy matches what Fastrans really collects, uses and shares. */
  "privacy.dataMap": null,
} satisfies Record<string, boolean | null>;

const drafted = {
  // ── Whole-document sign-off ──────────────────────────────────────────
  /** Counsel has approved the Privacy Policy for every country served. */
  "privacy.approved": null,
  /** Counsel has approved the Terms for every country served. */
  "terms.approved": null,
  /** Counsel has approved the sanctions guide in full. */
  "guide3.approved": null,

  // ── Drafted wording awaiting approval (true = approved as drafted) ───
  /** "There is no general ban on sending personal money to family in Sudan…" */
  "legal.noGeneralBan": null,
  /** "Is Sudan still under sanctions?" answer. */
  "legal.stillSanctions": null,
  /** "Fastrans is a money transfer service. It is not a bank." */
  "legal.notABank": null,
  /** The safeguarding statement (the text is fill "company.safeguarding"). Must not suggest bank deposit protection if none applies. */
  "about.safeguarding": null,
  /** The US remittance tax answer. */
  "legal.usTax": null,
  /** What a customer may be told about a hold. */
  "legal.holdDisclosure": null,
  /** "We share information with authorities only where the law requires it." */
  "legal.authorities": null,
  /** "We cannot open an account or send a transfer without the identity and recipient details the law requires…" */
  "privacy.mandatory": null,
  /** "Send only your own money, or money your family has given you to send…" */
  "terms.sendingForOthers": null,

} satisfies Record<string, DraftedValue>;

const counsel = {
  // ── Wording counsel must write ({ en, ar }) ──────────────────────────
  /** Cancellation and refund rights for each sending country (How it works, FAQ). */
  "legal.cancellation": null,
  /** Delivery-time wording for each sending country. US rules require a stated date of availability. */
  "legal.deliveryTime": null,
  /** External complaints body in each sending country, and its name. */
  "legal.complaintsBody": null,
  /** Privacy: the organisation responsible for personal information in each region, and any local representative. */
  "privacy.controller": null,
  /** Privacy: consent and notice wording for face data. */
  "privacy.faceConsent": null,
  /** Privacy: how recipients are told their information is used, their rights, what the sender should tell them. */
  "privacy.recipientNotice": null,
  /** Privacy: marketing messages, when they may be sent and how to opt out, per country. */
  "privacy.marketing": null,
  /** Privacy: for UK and EU customers, the legal basis for each use. */
  "privacy.legalBases": null,
  /** Privacy: automated decisions and the right to ask for a person to review them. */
  "privacy.automated": null,
  /** Privacy: which authorities, in which countries. */
  "privacy.authorities": null,
  /** Privacy: safeguards for international transfers of data from the UK, the EU and Canada. */
  "privacy.transfers": null,
  /** Privacy: retention periods per country, and what happens when an account is closed. */
  "privacy.retention": null,
  /** Privacy: what you will do if a breach affects customers. */
  "privacy.breach": null,
  /** Privacy: the specific rights, notices and authorities for the UK, EU, Canada (incl. Quebec) and US. */
  "privacy.regionalRights": null,
  /** Privacy: how and when customers are told about changes. */
  "privacy.changes": null,
  /** Terms: contracting company per country, not-a-bank and safeguarding statements, required regulator notices. */
  "terms.contracting": null,
  /** Terms: waiting-list terms, if you collect one (pre-launch only). */
  "terms.waitlist": null,
  /** Terms: who bears the loss from unauthorised use, per country. */
  "terms.unauthorised": null,
  /** Terms: sign-in security, limits, and unused, closed or deceased holders' accounts. */
  "terms.accountSecurity": null,
  /** Terms: disclosures and receipt required before and after payment, per country. */
  "terms.disclosures": null,
  /** Terms: what happens if a payment fails or is reversed. */
  "terms.failedPayment": null,
  /** Terms: delivery-time commitments and disclosures per country. */
  "terms.delivery": null,
  /** Terms: cancellation and refund rights per country. */
  "terms.cancellation": null,
  /** Terms: uncollected cash pickups and unclaimed money. */
  "terms.uncollected": null,
  /** Terms: error reporting and resolution per country, with deadlines. */
  "terms.errors": null,
  /** Terms: when Fastrans may refuse, delay, suspend or close, and the customer's right to close. */
  "terms.refusal": null,
  /** Terms: the whole liability section. Nothing is drafted on purpose. */
  "terms.liability": null,
  /** Terms: external complaints bodies and how disputes are resolved. */
  "terms.disputes": null,
  /** Terms: consent to electronic notices and the language of the contract (incl. French for Quebec). */
  "terms.notices": null,
  /** Terms: the licence to use the app and ownership of its content. */
  "terms.appLicence": null,
  /** Terms: how and when customers are told of changes, notice period, right to close. */
  "terms.changes": null,
  /** Terms: governing law and courts per sending country. */
  "terms.law": null,
  /** Sanctions guide: each European country served that is outside the EU. */
  "guide3.nonEu": null,
  /** Sanctions guide: what a customer may be told when a transfer is stopped, and how money is returned. */
  "guide3.stopped": null,
} satisfies Record<string, CounselValue>;

export type FillKey = keyof typeof fill;
export type ConfirmKey = keyof typeof confirm;
export type DraftedKey = keyof typeof drafted;
export type CounselKey = keyof typeof counsel;

export type Facts = {
  fill: Record<FillKey, FillValue>;
  confirm: Record<ConfirmKey, boolean | null>;
  drafted: Record<DraftedKey, DraftedValue>;
  counsel: Record<CounselKey, CounselValue>;
};

export const facts: Facts = { fill, confirm, drafted, counsel };

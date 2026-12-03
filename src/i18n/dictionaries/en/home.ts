import { a, confirm, fact, legal, rich, type Block, type Launchable, type Rich } from "@/lib/rich";

/** Home (/). Source: content.md section 4. Facts come from src/data/facts.ts. */
export const home = {
  meta: {
    title: "Send Money to Sudan Online | Money Transfer App | Fastrans",
    description:
      "Send money to Sudan online with the Fastrans app. See the fee, the exchange rate and the exact amount we pay out before you confirm your transfer.",
  },
  hero: {
    eyebrow: "Money transfer to Sudan",
    /** Three explicit lines; the last is the accent. */
    title: ["Send money", "to Sudan,", "with care."],
    lead: "Fastrans is a money transfer app for people abroad who support family in Sudan. You see our fee, our rate and the amount we pay out before you confirm.",
    secondary: "See how it works",
    /** Shown under the buttons while the app is not open. */
    notice: {
      pre: "Fastrans is not open yet. Leave your email and we will write to you once, when you can send from your country.",
      open: "",
    } satisfies Launchable<string>,
    scrollCue: "Scroll to explore",
  },
  who: {
    eyebrow: "Who it is for",
    title: "Built for the people between places.",
    body: [
      rich`You live in one country. Your family lives in another. You send money for rent, school fees, medicine, a wedding, an ordinary month.`,
      rich`Fastrans is made for that. We send to one country, Sudan, so we can do it properly. ${confirm("sending.regions", "We serve people living in the United States, the United Kingdom, Canada and Europe.")}`,
    ] as Rich[],
    link: "Where you can send from",
  },
  steps: {
    eyebrow: "How it works",
    title: ["How it works,", "in three steps."],
    items: [
      { title: "Create your account.", body: "Sign up and verify your identity." },
      {
        title: "Set up your transfer.",
        body: "Enter the amount and choose who receives it. We show our fee, our rate and the amount we pay out.",
      },
      { title: "Confirm and track it.", body: "Pay, then track each step until the money is paid out." },
    ],
    link: "How to send money to Sudan, step by step",
  },
  payout: {
    eyebrow: "Payout",
    title: ["How your recipient", "is paid."],
    blocks: [
      { p: rich`People in Sudan receive money in different ways. The right one depends on where they are and what is working there.` },
      { slot: "payout.methods" },
    ] as Block[],
    link: "Payout methods and the areas we reach",
  },
  cost: {
    eyebrow: "Cost",
    title: ["Our fee and rate,", "before you confirm."],
    blocks: [
      { p: rich`The cost of a transfer has two parts: the fee and the exchange rate. We show both.` },
      { p: rich`Before you pay, you see our fee, the rate we use and the amount we pay out to your recipient.` },
      { p: rich`${fact("cost.fee")}` },
      { p: rich`${fact("cost.margin")}` },
      { p: rich`Your bank may charge you for the payment. A cash-out agent in Sudan may charge your recipient. We cannot see or control those charges.` },
    ] as Block[],
  },
  trust: {
    eyebrow: "Trust",
    title: "Trust, designed in.",
    items: [
      {
        title: "You see before you pay.",
        body: rich`Our fee, our rate and the amount we pay out are on the screen before you confirm.`,
      },
      { title: "Checked properly.", body: rich`We verify identities and screen transfers to meet our legal duties.` },
      { title: "A person answers.", body: rich`${fact("support.hoursLanguages")}` },
    ],
    licence: rich`${fact("licence.statement")}`,
    link: "How Fastrans is regulated",
  },
  quick: {
    eyebrow: "Questions",
    title: ["Quick", "answers."],
    items: [
      {
        q: "Where can I send from?",
        a: rich`${fact("sending.countriesShort")} See the full list on ${a("/where-we-send#send-from", "Where we send")}.`,
      },
      {
        q: "Is it legal to send money to Sudan?",
        a: rich`${legal("legal.noGeneralBan", "There is no general ban on sending personal money to family in Sudan from the US, the UK, the EU or Canada.")} Read ${a("/insights/sudan-sanctions-family-transfers", "our guide to sanctions and family transfers")}.`,
      },
      {
        q: "How long does it take?",
        a: rich`${fact("time.byMethod")} See ${a("/faq#faq-speed", "delivery times in the FAQ")}.`,
      },
    ],
    link: "All questions about sending money to Sudan",
  },
};

/** Closing call to action, shared by every page. */
export const cta = {
  eyebrow: "Begin",
  heading: { pre: ["Tell me when", "it opens."], open: ["Start your", "first transfer."] } satisfies Launchable<string[]>,
  text: {
    pre: "Leave your email and we will write to you once, when you can send from your country.",
    open: "Get the app, or ask us anything about sending to Sudan.",
  } satisfies Launchable<string>,
  primary: { pre: "Tell me when it opens", open: "Get the app" } satisfies Launchable<string>,
  contact: "Contact us",
  faq: "Read the FAQ",
  how: "See how it works",
  /** The FAQ page closes with its own heading. */
  question: ["Still have", "a question?"],
};

import { a, launch, rich, type Block } from "@/lib/rich";

type RegionCopy = {
  meta: { title: string; description: string };
  /** Two-part headline: plain, accent. */
  heading: [string, string];
  lead: string;
  /** Title of the "sending from here" section. */
  fromTitle: [string, string];
  faqTitle: [string, string];
  /** Link text pointing at this page, from Where we send and the other region pages. */
  link: string;
  /** Short name for the footer list. */
  footer: string;
};

/**
 * Region pages (/send-money-to-sudan-from-usa …). Not in content.md: drafted
 * by Claude for the owner's sign-off. Facts come from facts.ts; the payout,
 * cost and FAQ answers are reused from Where we send, Home and the FAQ.
 */
export const regions = {
  shared: {
    eyebrow: "Send money to Sudan",
    steps: {
      title: ["Three steps,", "from sign-up to payout."],
      blocks: [
        {
          ol: [
            rich`${launch({ pre: "You will create an account and verify your identity.", open: "Create an account and verify your identity." })}`,
            rich`${launch({
              pre: "You will enter the amount and see our fee, our rate and the amount we pay out before you confirm.",
              open: "Enter the amount. You see our fee, our rate and the amount we pay out before you confirm.",
            })}`,
            rich`${launch({
              pre: "You will choose your recipient, pay, and follow the transfer until it is paid out.",
              open: "Choose your recipient, pay, and follow the transfer until it is paid out.",
            })}`,
          ],
        },
      ] as Block[],
      link: "Every step in detail",
    },
    rateLink: "Why the Sudanese pound has more than one exchange rate",
    faqMore: rich`More answers are on ${a("/faq", "the FAQ page")}.`,
    others: { title: ["Sending from", "somewhere else?"] as [string, string] },
    /** Footer column heading. */
    footer: "Send from",
  },
  us: {
    meta: {
      title: "Send Money to Sudan from the USA | Fastrans",
      description:
        "How to send money to Sudan from the United States with Fastrans: paying from the US, how your recipient is paid, what it costs and the US remittance tax.",
    },
    heading: ["Send money to Sudan", "from the United States."],
    lead: "Fastrans is for people in the United States who support family in Sudan. This page covers paying from the US, how your recipient is paid, what it costs and the questions US senders ask most.",
    fromTitle: ["Sending from", "the United States."],
    faqTitle: ["Questions from", "US senders."],
    link: "Sending from the United States: the full guide",
    footer: "United States",
  },
  uk: {
    meta: {
      title: "Send Money to Sudan from the UK | Fastrans",
      description:
        "How to send money to Sudan from the United Kingdom with Fastrans: paying from the UK, how your recipient is paid, what it costs and how your money is held.",
    },
    heading: ["Send money to Sudan", "from the UK."],
    lead: "Fastrans is for people in the United Kingdom who support family in Sudan. This page covers paying from the UK, how your recipient is paid, what it costs and the questions UK senders ask most.",
    fromTitle: ["Sending from", "the United Kingdom."],
    faqTitle: ["Questions from", "UK senders."],
    link: "Sending from the United Kingdom: the full guide",
    footer: "United Kingdom",
  },
  canada: {
    meta: {
      title: "Send Money to Sudan from Canada | Fastrans",
      description:
        "How to send money to Sudan from Canada with Fastrans: paying from Canada, how your recipient is paid, what it costs and how your money is held.",
    },
    heading: ["Send money to Sudan", "from Canada."],
    lead: "Fastrans is for people in Canada who support family in Sudan. This page covers paying from Canada, how your recipient is paid, what it costs and the questions Canadian senders ask most.",
    fromTitle: ["Sending from", "Canada."],
    faqTitle: ["Questions from", "Canadian senders."],
    link: "Sending from Canada: the full guide",
    footer: "Canada",
  },
  europe: {
    meta: {
      title: "Send Money to Sudan from Europe | Fastrans",
      description:
        "How to send money to Sudan from Europe with Fastrans: the countries you can send from, how your recipient is paid and what it costs.",
    },
    heading: ["Send money to Sudan", "from Europe."],
    lead: "Fastrans is for people in Europe who support family in Sudan. This page covers the countries you can send from, how your recipient is paid, what it costs and the questions European senders ask most.",
    fromTitle: ["Sending from", "Europe."],
    faqTitle: ["Questions from", "senders in Europe."],
    link: "Sending from Europe: the full guide",
    footer: "Europe",
  },
} satisfies { shared: unknown } & Record<"us" | "uk" | "canada" | "europe", RegionCopy>;

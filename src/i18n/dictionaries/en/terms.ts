import { a, confirm, counsel, fact, launch, legal, rich, type Block } from "@/lib/rich";

type Section = { title: string; blocks: Block[] };

/**
 * Terms and Conditions (/terms). Source: content.md section 11.
 * DRAFT FOR LEGAL REVIEW. An outline in plain language, not a contract.
 * Sections marked counsel() are left for a lawyer on purpose. The page stays
 * hidden from search until legal "terms.approved" is set in src/data/facts.ts.
 * Section keys are link targets: "terms-" + key.
 */
export const terms = {
  meta: {
    title: "Terms and Conditions | Fastrans",
    description:
      "The terms for using Fastrans to send money to Sudan: who can use it, how transfers, fees and exchange rates work, cancellations, refunds and complaints.",
  },
  eyebrow: "Legal",
  heading: "Terms and Conditions",
  lead: "These terms are the agreement between you and Fastrans when you use our app and website to send money.",
  updated: rich`${fact("terms.updated")}`,
  sections: {
    "1": {
      title: "About us",
      blocks: [
        { p: rich`Fastrans is provided by ${fact("company.details")}.` },
        { slot: "licence.detail" },
        { p: rich`${counsel("terms.contracting")}` },
      ],
    },
    "2": {
      title: "Who can use Fastrans",
      blocks: [
        { p: rich`To use Fastrans you must:` },
        {
          ul: [
            rich`be at least ${fact("age.minimum")} years old;`,
            rich`live in a country where Fastrans is available;`,
            rich`pass our identity checks.`,
          ],
        },
        {
          p: rich`${legal("terms.sendingForOthers", "Send only your own money, or money your family has given you to send, and tell us if we ask. Do not send for strangers or for a fee.")}`,
        },
        { p: rich`${fact("business.terms")}` },
        { p: rich`${launch({ pre: rich`${counsel("terms.waitlist")}`, open: "" })}` },
      ],
    },
    "3": {
      title: "Your account",
      blocks: [
        { p: rich`Keep your login details secret and your contact details current. Tell us at once if you think someone else has used your account.` },
        { p: rich`${counsel("terms.unauthorised")}` },
        { p: rich`${counsel("terms.accountSecurity")}` },
      ],
    },
    "4": {
      title: "Checking who you are",
      blocks: [
        { p: rich`We verify your identity and ask how you use the service, to meet our legal duties. We may ask for documents and information when you sign up and later. We may delay or refuse a transfer until we have what we need. We screen transfers against sanctions lists.` },
      ],
    },
    "5": {
      title: "Sending a transfer",
      blocks: [
        { p: rich`Before you confirm a transfer, we show you:` },
        {
          ul: [
            rich`the amount you pay;`,
            rich`our fee;`,
            rich`our exchange rate;`,
            rich`the amount we pay out to your recipient;`,
            rich`${confirm("confirm.availabilityTime", "when we expect the money to be available.")}`,
          ],
        },
        { p: rich`${counsel("terms.disclosures")}` },
        { p: rich`A transfer starts when you confirm it and we receive your payment. You are responsible for giving us correct recipient details. We send the money to the details you enter.` },
        { p: rich`${counsel("terms.failedPayment")}` },
      ],
    },
    "6": {
      title: "Fees and exchange rates",
      blocks: [
        {
          p: rich`Our fee and exchange rate are shown before you confirm. ${fact("cost.rateBasis")} ${confirm("confirm.rateFixed", "The rate shown applies to that transfer once you have paid.")}`,
        },
        { p: rich`Your bank or card issuer may charge you for the payment. Third parties in Sudan may charge your recipient to withdraw cash. These charges are not ours.` },
        { p: rich`${fact("cost.taxes")}` },
      ],
    },
    "7": {
      title: "Delivery times",
      blocks: [
        { p: rich`${counsel("terms.delivery")}` },
        { p: rich`Events in Sudan that are outside our control can delay a payout. These include power cuts, network outages and closures of banks or pickup points.` },
      ],
    },
    "8": {
      title: "Cancellations and refunds",
      blocks: [{ slot: "cancel.rules" }, { p: rich`${counsel("terms.cancellation")}` }, { p: rich`${counsel("terms.uncollected")}` }],
    },
    "9": {
      title: "If something goes wrong",
      blocks: [
        { p: rich`Tell us as soon as you notice a problem: a transfer you did not authorise, a wrong amount, or money that did not arrive.` },
        { p: rich`${counsel("terms.errors")}` },
        { p: rich`If the recipient details you gave were wrong, we will try to recover the money but cannot promise to.` },
      ],
    },
    "10": {
      title: "What you must not do",
      blocks: [
        { p: rich`You must not use Fastrans to:` },
        {
          ul: [
            rich`break the law, including sanctions and anti-money-laundering law;`,
            rich`send money to or for a sanctioned person or organisation;`,
            rich`hide who the real sender or recipient is;`,
            rich`pay for illegal goods or services;`,
            rich`commit fraud or give us false information.`,
          ],
        },
      ],
    },
    "11": { title: "When we can refuse, suspend or close", blocks: [{ p: rich`${counsel("terms.refusal")}` }] },
    "12": { title: "Our responsibility to you", blocks: [{ p: rich`${counsel("terms.liability")}` }] },
    "13": {
      title: "Complaints and disputes",
      blocks: [{ slot: "complaint.route" }, { p: rich`${counsel("terms.disputes")}` }],
    },
    "14": {
      title: "Your information",
      blocks: [{ p: rich`${a("/privacy-policy", "Our Privacy Policy")} explains how we use personal information.` }],
    },
    "15": { title: "How we contact you", blocks: [{ p: rich`${counsel("terms.notices")}` }] },
    "16": { title: "The app", blocks: [{ p: rich`${counsel("terms.appLicence")}` }] },
    "17": { title: "Changes to these terms", blocks: [{ p: rich`${counsel("terms.changes")}` }] },
    "18": { title: "Governing law", blocks: [{ p: rich`${counsel("terms.law")}` }] },
    "19": { title: "Contact", blocks: [{ slot: "terms.contact" }] },
  } satisfies Record<string, Section>,
  related: rich`See also ${a("/privacy-policy", "our Privacy Policy")}, ${a("/faq", "the FAQ")}, or ${a("/contact", "contact us")}.`,
};

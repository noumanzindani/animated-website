import { a, confirm, counsel, fact, legal, rich, type Block } from "@/lib/rich";

type Section = { title: string; blocks: Block[] };

/**
 * Privacy Policy (/privacy-policy). Source: content.md section 10.
 * DRAFT FOR LEGAL REVIEW. Written without knowing what data Fastrans really
 * collects. The page stays hidden from search until legal "privacy.approved"
 * and confirm "privacy.dataMap" are set in src/data/facts.ts.
 * Section keys are link targets: "privacy-" + key.
 */
export const privacy = {
  meta: {
    title: "Privacy Policy | Fastrans",
    description:
      "How Fastrans collects, uses, shares and protects your personal information when you create an account and send money to Sudan, and the rights you have.",
  },
  eyebrow: "Legal",
  heading: "Privacy Policy",
  lead: "This policy explains what personal information Fastrans collects, why we collect it, who we share it with and the choices you have.",
  updated: rich`${fact("privacy.updated")}`,
  sections: {
    "1": {
      title: "Who we are",
      blocks: [
        {
          p: rich`${fact("company.legalName")} ("Fastrans", "we") provides the Fastrans app and website. ${counsel("privacy.controller")}`,
        },
        { p: rich`Contact us about privacy at ${fact("privacy.email")}.` },
      ],
    },
    "2": {
      title: "Information we collect",
      blocks: [
        { h: "Information you give us" },
        {
          ul: [
            rich`Contact details, such as your name, email address and phone number.`,
            rich`Identity details, such as your date of birth, address and a copy of your ID.`,
            rich`${confirm("confirm.faceData", rich`A photo of your face, used to check it matches your ID. ${counsel("privacy.faceConsent")}`)}`,
            rich`Recipient details, such as your recipient's name, phone number and account details.`,
            rich`Payment details needed to pay for a transfer. ${confirm("confirm.cardData", "Card details are handled by our payment provider and are not stored by us.")}`,
            rich`Messages you send us.`,
          ],
        },
        { h: "Information we collect when you use Fastrans" },
        {
          ul: [
            rich`Transfer records: amounts, dates, recipients and status.`,
            rich`Device and usage information, such as device type, IP address and app activity.`,
            rich`${confirm("confirm.location", "Approximate location, used to prevent fraud.")}`,
            rich`${fact("privacy.appPermissions")}`,
          ],
        },
        { h: "Information from others" },
        {
          ul: [
            rich`Results of identity, fraud and sanctions checks from our verification providers.`,
            rich`Information from payment and payout partners about whether a transfer succeeded.`,
          ],
        },
        { h: "If you contact us or join our waiting list" },
        {
          ul: [
            rich`The name, email address and message you send through our contact form. ${fact("privacy.waitlistRetention")}`,
          ],
        },
      ],
    },
    "3": {
      title: "Whether you have to give us information",
      blocks: [
        {
          p: rich`${legal("privacy.mandatory", "We cannot open an account or send a transfer without the identity and recipient details the law requires. If you choose not to give them, we cannot provide the service.")}`,
        },
      ],
    },
    "4": {
      title: "Your recipient's information",
      blocks: [
        {
          p: rich`When you send money, you give us information about another person. ${counsel("privacy.recipientNotice")}`,
        },
      ],
    },
    "5": {
      title: "How we use information",
      blocks: [
        { p: rich`We use personal information to:` },
        {
          ul: [
            rich`open and manage your account;`,
            rich`verify your identity;`,
            rich`carry out the transfers you ask for;`,
            rich`prevent fraud, money laundering and other unlawful use;`,
            rich`meet legal and regulatory duties, including record keeping and reporting;`,
            rich`answer your questions and complaints;`,
            rich`improve the app.`,
          ],
        },
        { p: rich`${counsel("privacy.marketing")}` },
        { p: rich`${counsel("privacy.legalBases")}` },
        { p: rich`${counsel("privacy.automated")}` },
      ],
    },
    "6": {
      title: "Who we share information with",
      blocks: [
        {
          ul: [
            rich`Payout partners and banks that pay your recipient. ${fact("privacy.partners")}`,
            rich`Payment providers that process your payment.`,
            rich`Verification and fraud-prevention providers.`,
            rich`Service providers that host our systems or help us support customers.`,
            rich`Regulators, courts, law enforcement and financial intelligence authorities, where the law requires it. ${counsel("privacy.authorities")}`,
            rich`A buyer or successor, if Fastrans is sold or reorganised.`,
          ],
        },
        { p: rich`${confirm("confirm.noSale", "We do not sell your personal information or share it for advertising.")}` },
      ],
    },
    "7": {
      title: "Sending information to other countries",
      blocks: [
        {
          p: rich`To pay your recipient, we send their name and payout details to our payout partner in Sudan. ${confirm("confirm.noDocsToSudan", "We do not send your identity documents to Sudan.")} Our providers may process information in other countries. ${counsel("privacy.transfers")}`,
        },
      ],
    },
    "8": { title: "How long we keep information", blocks: [{ p: rich`${counsel("privacy.retention")}` }] },
    "9": {
      title: "How we protect information",
      blocks: [{ slot: "privacy.security" }, { p: rich`${counsel("privacy.breach")}` }],
    },
    "10": {
      title: "Your rights",
      blocks: [
        { p: rich`Depending on where you live, you may have the right to:` },
        {
          ul: [
            rich`see the information we hold about you;`,
            rich`correct information that is wrong;`,
            rich`ask us to delete information, where we are not required to keep it;`,
            rich`object to or limit some uses;`,
            rich`receive a copy of your information in a portable format;`,
            rich`withdraw consent you have given.`,
          ],
        },
        { p: rich`To use these rights, write to ${fact("privacy.email")}. We may need to verify your identity first.` },
        { p: rich`${counsel("privacy.regionalRights")}` },
      ],
    },
    "11": { title: "Cookies and similar technologies", blocks: [{ slot: "privacy.cookies" }] },
    "12": {
      title: "Children",
      blocks: [
        { p: rich`Fastrans is for adults. We do not knowingly collect information from anyone under ${fact("age.minimum")}.` },
      ],
    },
    "13": { title: "Changes to this policy", blocks: [{ p: rich`${counsel("privacy.changes")}` }] },
  } satisfies Record<string, Section>,
  related: rich`See also ${a("/terms", "our Terms and Conditions")}, or ${a("/contact", "contact us")}.`,
};

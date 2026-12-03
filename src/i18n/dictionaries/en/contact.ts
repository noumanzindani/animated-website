import { confirm, counsel, fact, rich, type Block, type Launchable } from "@/lib/rich";

/** Contact (/contact). Source: content.md section 9. */
export const contact = {
  meta: {
    title: "Contact Fastrans | Help with Money Transfers to Sudan",
    description:
      "Contact Fastrans support about a transfer to Sudan, your account or a complaint. See our hours, languages and how to reach a person.",
  },
  eyebrow: "Contact Fastrans",
  heading: ["Contact", "Fastrans."],
  lead: {
    pre: "Leave your email and we will write to you once, when you can send from your country. You can also ask us a question.",
    open: "Ask about a transfer or your account. A person answers.",
  } satisfies Launchable<string>,
  reach: {
    title: ["How to", "reach us."],
    items: [
      { label: "In the app:", body: rich`${fact("support.inApp")}` },
      { label: "Email:", body: rich`${fact("support.email")}` },
      { label: "Languages:", body: rich`${fact("support.languages")}` },
    ],
    /** Shown unless support.hasPhone is false. */
    phone: { label: "Phone:", body: rich`${fact("support.phone")}` },
    response: rich`${fact("support.responseTime")}`,
  },
  before: {
    title: ["Before you", "write to us."],
    blocks: [
      {
        p: rich`Many questions are answered in our FAQ. If yours is about a transfer, include the transfer reference so we can find it.`,
      },
      { p: rich`${confirm("confirm.neverAskPassword", "Never send your password or login code. We will not ask for them.")}` },
    ] as Block[],
    link: "Questions and answers about sending money to Sudan",
  },
  formTitle: ["Write", "to us."],
  complaints: {
    title: ["Make a", "complaint."],
    blocks: [{ slot: "complaint.route" }, { p: rich`${counsel("legal.complaintsBody")}` }] as Block[],
  },
  company: {
    title: "Company details",
    blocks: [{ slot: "company.details" }] as Block[],
  },
};

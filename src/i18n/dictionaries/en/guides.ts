import { a, confirm, counsel, fact, legal, rich, type Block } from "@/lib/rich";

type Guide = {
  meta: { title: string; description: string };
  /** Two-part headline: plain, accent. */
  heading: [string, string];
  lead: Block[];
  checked: Block[];
  /** Shown under the lead (Guide 3 only). */
  note?: string;
  sections: { id: string; title: string; blocks: Block[] }[];
};

/**
 * The three Journal guides. Source: content.md section 12. Keyed by slug.
 * Each shows "Last checked" and must be reviewed at least every three months.
 */
export const guides = {
  "send-money-to-bankak-from-abroad": {
    meta: {
      title: "How to Send Money to a Bankak Account from Abroad | Fastrans",
      description:
        "How to send money from abroad to a Bankak account in Sudan: what Bankak is, the account number you need, how your recipient gets cash and what can delay it.",
    },
    heading: ["Send money to Bankak", "from abroad."],
    lead: [{ p: rich`${fact("bankak.statement")} This guide explains what you need and what your recipient should expect.` }],
    checked: [{ p: rich`${fact("guide1.checked")}` }],
    sections: [
      {
        id: "bankak-what",
        title: "What Bankak is.",
        blocks: [
          { p: rich`Bankak is the mobile banking app of the Bank of Khartoum. People in Sudan use it to hold money, pay other people and pay shops from their phone.` },
        ],
      },
      { id: "bankak-need", title: "What you need from your recipient.", blocks: [{ slot: "bankak.identifier" }] },
      { id: "bankak-steps", title: "How to send, step by step.", blocks: [{ slot: "bankak.steps" }] },
      {
        id: "bankak-use",
        title: "How your recipient uses the money.",
        blocks: [
          { p: rich`The money arrives as a balance in Bankak. Your recipient can pay with it from the app. The Bank of Khartoum says a balance can also be withdrawn as cash at its cash machines and through its agents.` },
          { p: rich`Some agents and shops charge a commission to turn a balance into cash. The amount varies by place. Fastrans does not set or receive it. Ask your recipient what the local charge is before you decide how much to send.` },
        ],
      },
      {
        id: "bankak-down",
        title: "If Bankak is not working.",
        blocks: [
          { p: rich`Bankak depends on a mobile network and on the bank's systems, and both have had outages. If a payout cannot be completed, the app shows the delay. ${fact("delay.retry")}` },
        ],
      },
      {
        id: "bankak-none",
        title: "If your recipient does not have Bankak.",
        blocks: [{ slot: "bankak.otherMethods" }, { p: rich`See ${a("/where-we-send#send-payout", "every payout method on Where we send")}.` }],
      },
    ],
  },
  "sudanese-pound-exchange-rates": {
    meta: {
      title: "Sudanese Pound Exchange Rates: Bank vs Market Rate | Fastrans",
      description:
        "Why the Sudanese pound has more than one exchange rate, what the bank rate and the market rate are, and how to compare money transfer services fairly.",
    },
    heading: ["Sudanese pound", "exchange rates."],
    lead: [
      { p: rich`The Sudanese pound has more than one exchange rate. This guide explains why, and how to compare transfer services when the rates differ.` },
    ],
    checked: [{ p: rich`${fact("guide2.checked")}` }],
    sections: [
      {
        id: "rates-why",
        title: "Why there is more than one rate.",
        blocks: [
          { p: rich`Banks in Sudan publish the rate at which they exchange the pound. Outside the banks, traders exchange money at their own rate. This second rate is often called the market rate or the parallel rate.` },
          {
            p: rich`The two can be far apart. ${confirm("guide2.showExample", rich`In 2026, news reports have described the market rate at around twice the rate offered by some banks. ${fact("guide2.example")}`)}`,
          },
        ],
      },
      {
        id: "rates-which",
        title: "Which rate a transfer service uses.",
        blocks: [
          { p: rich`A licensed transfer service pays out through banks or licensed partners, at rates available to them. ${fact("cost.rateBasisLong")}` },
        ],
      },
      {
        id: "rates-compare",
        title: "How to compare services.",
        blocks: [
          { p: rich`Do not compare fees alone. For the same amount sent, compare the amount paid out to your recipient. That one number includes both the fee and the rate.` },
          { p: rich`Then ask what your recipient will pay to use the money. A commission to turn a balance into cash reduces what they keep.` },
        ],
      },
      {
        id: "rates-change",
        title: "Why the rate changes.",
        blocks: [
          { p: rich`The pound's value moves often, sometimes within a day. With Fastrans you see the rate before you confirm. ${confirm("confirm.rateFixed", "The rate is fixed for that transfer once you pay.")}` },
        ],
      },
      {
        id: "rates-not",
        title: "What we do not do.",
        blocks: [
          { p: rich`We do not show a live rate on this page, because any number here would soon be out of date. Open the app to see the rate for a transfer today.` },
        ],
      },
    ],
  },
  "sudan-sanctions-family-transfers": {
    meta: {
      title: "Is It Legal to Send Money to Sudan? Sanctions Guide | Fastrans",
      description:
        "What US, UK, EU and Canadian sanctions on Sudan cover, what they do not, and what they mean when you send money to family. General information only.",
    },
    heading: ["Is it legal to send", "money to Sudan?"],
    lead: [
      {
        p: rich`${legal("guide3.approved", "There is no general ban on sending personal money to family in Sudan from the United States, the United Kingdom, the European Union or Canada. Sanctions do apply to listed people, groups and companies, and to at least one Sudanese bank.")}`,
      },
    ],
    checked: [{ p: rich`${fact("guide3.checked")}` }],
    note: "This guide is general information, not legal advice.",
    sections: [
      {
        id: "sanctions-2017",
        title: "What changed in 2017.",
        blocks: [
          { p: rich`For many years the United States banned most dealings with Sudan. That broad embargo ended in October 2017, and the regulations behind it were removed in 2018. The US Treasury now says US persons are not broadly prohibited from transactions involving Sudan.` },
        ],
      },
      {
        id: "sanctions-today",
        title: "What sanctions cover today.",
        blocks: [
          { p: rich`Sanctions today work mainly through lists. Governments name people, companies and organisations, and it is unlawful to send money to them or for them.` },
          {
            ul: [
              rich`United States: a sanctions programme that lists people and entities, including some linked to the fighting since April 2023, and older listings relating to Darfur. Since 2025, a chemical-weapons determination has also restricted some exports and US aid.`,
              rich`United Kingdom: asset freezes on listed people and entities, and restrictions on military goods and related services.`,
              rich`European Union: a list of people and entities whose assets are frozen, and, since July 2026, a ban on buying or importing gold from Sudan.`,
              rich`Canada: a ban on dealings with listed people and entities, and an arms embargo.`,
            ],
          },
          { p: rich`At least one Sudanese bank is on these lists. A transfer to an account at a listed bank cannot be sent, whoever the recipient is.` },
          { p: rich`${counsel("guide3.nonEu")}` },
        ],
      },
      {
        id: "sanctions-family",
        title: "What this means for a family transfer.",
        blocks: [
          { p: rich`Most transfers to family are not affected. A transfer is stopped if the recipient, or the bank or company it passes through, is on a list.` },
        ],
      },
      {
        id: "sanctions-fastrans",
        title: "What Fastrans does.",
        blocks: [{ p: rich`We screen every transfer against sanctions lists before it is sent. If we cannot send a transfer, we tell you. ${counsel("guide3.stopped")}` }],
      },
      {
        id: "sanctions-questions",
        title: "Why you may be asked questions.",
        blocks: [
          { p: rich`We may ask who your recipient is and what the money is for. These questions are part of the checks every licensed transfer service must make. Being asked does not mean you did anything wrong.` },
        ],
      },
    ],
  },
} satisfies Record<string, Guide>;

/** Journal index copy. */
export const journal = {
  meta: {
    title: "Guides to Sending Money to Sudan | Fastrans",
    description:
      "Plain guides for people abroad who send money to Sudan: paying into Bankak, Sudanese pound exchange rates, and what sanctions mean for family transfers.",
  },
  eyebrow: "Journal",
  heading: ["Guides for sending", "money to Sudan."],
  lead: "Plain answers to the questions people ask before they send money to family in Sudan.",
  lastChecked: "Last checked",
  read: "Read the guide",
  next: "Read next",
};

import { a, fact, rich, type Block } from "@/lib/rich";

/** Where we send (/where-we-send). Source: content.md section 7. */
export const whereWeSend = {
  meta: {
    title: "Send Money to Sudan from USA, UK, Canada & Europe | Fastrans",
    /** Payout methods are named here only once each is confirmed in facts.ts. */
    description: {
      lead: "Where Fastrans sends from and how money is paid out in Sudan",
      bank: "bank account",
      mobileApp: "mobile banking app",
      cashPickup: "cash pickup",
      or: "or",
      tail: "the areas we reach and the rate we use.",
    },
  },
  eyebrow: "Where we send",
  heading: ["Send to Sudan", "from where you live."],
  lead: "This page lists the countries you can send from, how your recipient is paid, and the parts of Sudan we reach.",
  from: {
    title: ["Countries you can", "send from."],
    blocks: [
      { h: "Send money to Sudan from the United States", id: "send-from-us" },
      { slot: "sending.us" },
      { h: "Send money to Sudan from the United Kingdom", id: "send-from-uk" },
      { slot: "sending.uk" },
      { h: "Send money to Sudan from Canada", id: "send-from-canada" },
      { slot: "sending.canada" },
      { h: "Send money to Sudan from Europe", id: "send-from-europe" },
      { slot: "sending.europe" },
    ] as Block[],
  },
  payout: {
    title: ["How your recipient", "is paid."],
    blocks: [
      {
        when: "decision.bankPayout",
        blocks: [{ h: "To a bank account", id: "send-payout-bank" }, { slot: "payout.bank" }],
      },
      {
        when: "decision.mobileAppPayout",
        blocks: [
          { h: "To a mobile banking app", id: "send-payout-app" },
          { slot: "payout.mobileApp" },
          {
            when: "decision.bankak",
            blocks: [
              {
                p: rich`Read ${a("/insights/send-money-to-bankak-from-abroad", "our guide to sending money to a Bankak account from abroad")}.`,
              },
            ],
          },
        ],
      },
      {
        when: "decision.cashPickup",
        blocks: [
          { h: "Cash pickup", id: "send-payout-cash" },
          { slot: "payout.cashPickup" },
          { p: rich`Ask your recipient to check that the pickup point is open that day.` },
        ],
      },
    ] as Block[],
  },
  areas: {
    title: ["Where in Sudan", "we pay out."],
    blocks: [
      { slot: "payout.areas" },
      { slot: "payout.areasReview" },
      { p: rich`We list where payout is working. Your recipient knows what is open near them, so ask them too.` },
      { p: rich`Mobile networks and electricity are unreliable in parts of Sudan. A payout to an app can be delayed when the network is down, even in an area we serve.` },
    ] as Block[],
  },
  rate: {
    title: ["The Sudanese pound exchange rate,", "explained."],
    blocks: [
      { p: rich`Sudan's currency is the Sudanese pound, written SDG. Its value changes often, and you may see more than one rate quoted for it.` },
      { p: rich`We show the rate we use before you confirm, next to the amount we pay out. Compare that amount, not only the fee.` },
      { p: rich`${fact("payout.currency")}` },
    ] as Block[],
    link: "Why there are different exchange rates for the Sudanese pound",
  },
  outside: {
    title: ["Family outside", "Sudan."],
    blocks: [{ p: rich`Some of your family may now be outside Sudan.` }, { slot: "payout.otherCountries" }] as Block[],
  },
  contents: "On this page",
};

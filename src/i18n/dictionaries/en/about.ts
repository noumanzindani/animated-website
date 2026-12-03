import { confirm, fact, legal, rich, type Block } from "@/lib/rich";

/** About (/about). Source: content.md section 5. */
export const about = {
  meta: {
    title: "About Fastrans | A Money Transfer App Built for Sudan",
    description:
      "Fastrans is a money transfer app for people abroad who send money to Sudan. Read why we built it, who runs it, how we work and how we are regulated.",
  },
  eyebrow: "About Fastrans",
  heading: ["Built for the people", "between places."],
  lead: "Fastrans is a money transfer app for people who live abroad and support family in Sudan.",
  why: {
    title: ["Why Fastrans", "exists."],
    blocks: [
      { slot: "company.story" },
      { p: rich`Sending money to Sudan is harder than sending to most countries. Fewer services offer it. It is not always clear what the recipient will be paid, or how.` },
      { p: rich`We built a service for this one route. We show you each cost and each step.` },
    ] as Block[],
  },
  serve: {
    title: ["The people", "we serve."],
    blocks: [
      {
        p: rich`Our customers support family in Sudan. ${confirm("sending.regions", "They live in the United States, the United Kingdom, Canada and Europe.")}`,
      },
      { p: rich`Since April 2023, sending has become harder. Mobile networks and banking apps go down. Some families have had to move. Many depend more on money from relatives abroad.` },
      { p: rich`We cannot change those conditions. We can be clear about our part: what we charge, what we pay out, and what we know when a payout is delayed.` },
    ] as Block[],
  },
  work: {
    eyebrow: "How we work",
    title: ["How we", "work."],
    items: [
      {
        title: "We show before you pay.",
        body: rich`Our fee, our rate and the amount we pay out are on the screen before you confirm.`,
      },
      {
        title: "We say what we cannot do.",
        body: rich`We publish the areas where we can pay out. If we cannot reach your recipient, the app tells you before you pay.`,
      },
      { title: "A person answers.", body: rich`${fact("support.who")}` },
    ],
  },
  safe: {
    title: ["Is Fastrans safe", "and licensed?"],
    blocks: [
      { slot: "company.details" },
      { slot: "licence.detail" },
      { p: rich`${legal("about.safeguarding", rich`${fact("company.safeguarding")}`)}` },
      { p: rich`We verify every customer's identity and screen every transfer against sanctions lists.` },
      { p: rich`${legal("legal.notABank", "Fastrans is a money transfer service. It is not a bank.")}` },
    ] as Block[],
  },
  team: {
    title: ["Who runs", "Fastrans."],
    blocks: [{ slot: "company.team" }] as Block[],
  },
};

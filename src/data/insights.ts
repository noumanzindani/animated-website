import type { Insight } from "@/types";
import { images } from "./images";

// Sample editorial articles.
export const insights: Insight[] = [
  {
    slug: "reading-an-exchange-rate",
    title: "How to read an exchange rate",
    category: "Guides",
    date: "2026-11-04",
    readingMinutes: 6,
    summary: "The rate you see, the rate you get, and the difference between them.",
    body: [
      "Every international transfer involves two prices: the exchange rate and the fee. Some providers fold one into the other.",
      "This sample article explains how to compare the two, so the number that arrives is the number you expected.",
    ],
    image: images.insightRates,
    isSample: true,
  },
  {
    slug: "the-long-way-round",
    title: "The long way round",
    category: "Essays",
    date: "2026-10-21",
    readingMinutes: 8,
    summary: "Why money still travels slower than the people who send it.",
    body: [
      "A message crosses the world in under a second. A payment can take days.",
      "This sample essay looks at the networks behind cross-border payments, and why they were never designed for individuals.",
    ],
    image: images.insightCorridors,
    isSample: true,
  },
  {
    slug: "security-you-can-feel",
    title: "Security you can feel",
    category: "Product",
    date: "2026-10-02",
    readingMinutes: 5,
    summary: "Designing protection that reassures rather than interrupts.",
    body: [
      "Good security is mostly invisible. The parts you do see should explain themselves.",
      "This sample article covers the design principles behind confirmations, alerts and account protection in a money app.",
    ],
    image: images.insightSecurity,
    isSample: true,
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

import type { Insight } from "@/types";

// Placeholder content.
export const insights: Insight[] = [
  { slug: "first-insight", title: "First Insight", date: "2026-11-01", summary: "Placeholder article summary.", body: "Placeholder article body." },
  { slug: "second-insight", title: "Second Insight", date: "2026-11-15", summary: "Placeholder article summary.", body: "Placeholder article body." },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

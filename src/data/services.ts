import type { Service } from "@/types";

// Placeholder content. Replace with real copy.
export const services: Service[] = [
  { slug: "strategy", title: "Strategy", summary: "Placeholder summary for strategy.", body: "Placeholder body copy for the strategy service." },
  { slug: "design", title: "Design", summary: "Placeholder summary for design.", body: "Placeholder body copy for the design service." },
  { slug: "development", title: "Development", summary: "Placeholder summary for development.", body: "Placeholder body copy for the development service." },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

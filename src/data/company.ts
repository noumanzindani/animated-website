import type { Principle, Stat, Testimonial } from "@/types";

// ALL figures and quotes here are SAMPLE content: invented for layout only.
// The UI shows a visible "Sample" marker wherever isSample is true.
// Replace with verified figures before launch. Financial claims carry legal weight.

export const stats: Stat[] = [
  { value: 120, suffix: "k", label: "Transfers completed", isSample: true },
  { value: 38, label: "Currencies held", isSample: true },
  { value: 4.8, suffix: "/5", label: "Average app rating", isSample: true },
  { value: 24, count: false, suffix: "/7", label: "Human support", isSample: true },
];

export const testimonials: Testimonial[] = [
  {
    quote: "For the first time, I know exactly what my mother receives before I press send.",
    name: "Amara O.",
    role: "Sample customer",
    isSample: true,
  },
  {
    quote: "I invoice clients in three currencies. Fastrans is the first tool that made that feel ordinary.",
    name: "Lucas M.",
    role: "Sample customer, freelance designer",
    isSample: true,
  },
  {
    quote: "Paying our team abroad used to take a morning. Now it takes one approval.",
    name: "Priya S.",
    role: "Sample customer, studio founder",
    isSample: true,
  },
];

/** Security and trust story for the pinned "Approach" section. */
export const principles: Principle[] = [
  {
    title: "Clarity before commitment",
    body: "Every cost and every step is shown before you confirm. Nothing is decided for you in the background.",
    isSample: true,
  },
  {
    title: "Protection by design",
    body: "Accounts are protected with layered verification, and unusual activity is flagged for review.",
    isSample: true,
  },
  {
    title: "People, not tickets",
    body: "When something needs attention, you reach a person who can see the whole picture.",
    isSample: true,
  },
];

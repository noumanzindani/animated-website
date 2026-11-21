import type { Service } from "@/types";

// Sample product capabilities. They describe design intent only: no fees,
// rates, transfer times or supported countries.
export const services: Service[] = [
  {
    slug: "send",
    index: "01",
    title: "Send",
    summary: "Move money to the people who matter, with every detail visible before you confirm.",
    body: [
      "Sending money should feel as considered as writing a letter, and as simple as sending a message.",
      "Fastrans shows the full picture before you commit: what you send, what arrives, and when you can expect it.",
    ],
    features: ["Full cost shown before you confirm", "Saved recipients", "Status updates at every step"],
    isSample: true,
  },
  {
    slug: "receive",
    index: "02",
    title: "Receive",
    summary: "Share a single link and let money find its way to you.",
    body: [
      "Receiving should never need a spreadsheet of account numbers.",
      "One personal link gives senders everything they need, and you get a clear record of what arrived.",
    ],
    features: ["Personal payment link", "Clear incoming history", "A notification when money arrives"],
    isSample: true,
  },
  {
    slug: "wallet",
    index: "03",
    title: "Wallet",
    summary: "Hold several currencies side by side, and convert when the moment is right.",
    body: [
      "Life rarely happens in one currency.",
      "The Fastrans wallet keeps balances in the currencies you use, so you choose when to convert instead of having it chosen for you.",
    ],
    features: ["Multiple currency balances", "Rate alerts", "One view of everything you hold"],
    isSample: true,
  },
  {
    slug: "business",
    index: "04",
    title: "Business",
    summary: "Pay teams, suppliers and partners abroad from one calm dashboard.",
    body: [
      "Growing across borders shouldn't mean growing your finance team at the same pace.",
      "Fastrans for Business brings batch payouts, approvals and exportable records into one place.",
    ],
    features: ["Batch payouts", "Approval workflows", "Exportable records"],
    isSample: true,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

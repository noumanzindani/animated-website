import type { Project } from "@/types";
import { images } from "./images";

// Sample use-case stories. Illustrative scenarios, not real customers or results.
export const projects: Project[] = [
  {
    slug: "close-to-home",
    title: "Close to home",
    audience: "Families abroad",
    summary: "Supporting family across a border, without the uncertainty.",
    body: [
      "For many people, sending money home is a ritual of care. It is also, too often, a ritual of waiting and guessing.",
      "This sample story follows a family that sends support every month, and what changes when every step is visible.",
    ],
    image: images.usecaseFamily,
    isSample: true,
  },
  {
    slug: "paid-in-full",
    title: "Paid in full",
    audience: "Independent professionals",
    summary: "Getting paid by clients abroad without losing track of what arrived.",
    body: [
      "Independent work crosses borders easily. Payments often don't.",
      "This sample story shows how a freelance designer could invoice international clients and hold earnings in the currencies they are paid in.",
    ],
    image: images.usecaseFreelance,
    isSample: true,
  },
  {
    slug: "one-ledger",
    title: "One ledger",
    audience: "Growing businesses",
    summary: "Paying a distributed team from one place.",
    body: [
      "A team in several countries means payroll in several currencies.",
      "This sample story imagines a studio that pays collaborators across time zones in one approved batch, with one record to reconcile.",
    ],
    image: images.usecaseBusiness,
    isSample: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

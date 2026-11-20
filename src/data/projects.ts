import type { Project } from "@/types";

// Placeholder content. Add images to /public/images and set `image`.
export const projects: Project[] = [
  { slug: "project-one", title: "Project One", client: "Client A", year: "2026", summary: "Placeholder project summary.", body: "Placeholder case study copy." },
  { slug: "project-two", title: "Project Two", client: "Client B", year: "2025", summary: "Placeholder project summary.", body: "Placeholder case study copy." },
  { slug: "project-three", title: "Project Three", client: "Client C", year: "2025", summary: "Placeholder project summary.", body: "Placeholder case study copy." },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectIndexPage() {
  return (
    <PageShell title="Projects">
      <CardGrid
        items={projects.map((item) => ({
          href: `/projects/${item.slug}`,
          title: item.title,
          summary: item.summary,
          meta: `${item.client} · ${item.year}`,
        }))}
      />
    </PageShell>
  );
}

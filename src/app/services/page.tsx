import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services" };

export default function ServiceIndexPage() {
  return (
    <PageShell title="Services">
      <CardGrid
        items={services.map((item) => ({
          href: `/services/${item.slug}`,
          title: item.title,
          summary: item.summary,
          meta: undefined,
        }))}
      />
    </PageShell>
  );
}

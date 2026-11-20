import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { insights } from "@/data/insights";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Insights" };

export default function InsightIndexPage() {
  return (
    <PageShell title="Insights">
      <CardGrid
        items={insights.map((item) => ({
          href: `/insights/${item.slug}`,
          title: item.title,
          summary: item.summary,
          meta: formatDate(item.date),
        }))}
      />
    </PageShell>
  );
}

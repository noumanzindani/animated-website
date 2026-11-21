import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { InsightCard } from "@/components/ui/InsightCard";
import { insights } from "@/data/insights";

export const metadata: Metadata = pageMetadata({
  title: "Journal",
  description: "Guides, essays and product notes on moving money across borders. Sample content.",
  path: "/insights",
});

export default function InsightsPage() {
  const [feature, ...rest] = insights;
  return (
    <PageShell
      eyebrow="Journal"
      title={
        <>
          Notes on money <em className="text-accent">in motion.</em>
        </>
      }
      lead="Guides, essays and product notes on moving money across borders, written plainly."
    >
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <InsightCard article={feature} feature eager headingLevel="h2" className="lg:col-span-7" />
        <div className="grid gap-16 lg:col-span-4 lg:col-start-9">
          {rest.map((article) => (
            <InsightCard key={article.slug} article={article} headingLevel="h2" />
          ))}
        </div>
      </Container>
    </PageShell>
  );
}

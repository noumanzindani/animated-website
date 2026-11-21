import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { InsightCard } from "@/components/ui/InsightCard";
import { Section } from "@/components/ui/Section";
import { insights } from "@/data/insights";
import { Reveal } from "@/components/animations/Reveal";

/** Journal teaser: one feature story plus two secondary articles. */
export function Insights() {
  const [feature, ...rest] = insights;
  return (
    <Section id="journal" aria-labelledby="journal-title" className="border-t border-line">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Journal" index="08" id="journal-title"
            title="Notes on money in motion." />
          <AnimatedLink href="/insights">All articles</AnimatedLink>
        </div>
        <Reveal stagger className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <InsightCard article={feature} feature className="lg:col-span-6" />
          <div className="grid gap-16 sm:grid-cols-2 lg:col-span-6 lg:gap-10">
            {rest.map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

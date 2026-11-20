import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsGrid } from "@/components/ui/StatsGrid";
import { Section } from "@/components/ui/Section";
import { stats } from "@/data/company";
import { SAMPLE_NOTICE } from "@/lib/constants";

export function Statistics({ index = "06" }: { index?: string }) {
  return (
    <Section id="numbers" tone="deep" aria-labelledby="numbers-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="In numbers"
            index={index}
            className="lg:col-span-6"
            title={<span id="numbers-title">A sense of scale.</span>}
          />
          <p className="max-w-sm text-sm text-subtle lg:col-span-4 lg:col-start-9">{SAMPLE_NOTICE}</p>
        </div>
        <div className="mt-20">
          <StatsGrid stats={stats} />
        </div>
      </Container>
    </Section>
  );
}

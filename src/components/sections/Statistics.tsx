import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsGrid } from "@/components/ui/StatsGrid";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, type Locale } from "@/i18n";

export function Statistics({ locale, index = "06" }: { locale: Locale; index?: string }) {
  const t = getDictionary(locale);
  const { stats } = getContent(locale);
  return (
    <Section id="numbers" tone="deep" aria-labelledby="numbers-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow={t.numbers.eyebrow}
            index={index}
            className="lg:col-span-6"
            id="numbers-title"
            title={t.numbers.title}
          />
          <p className="max-w-sm text-sm text-subtle lg:col-span-4 lg:col-start-9">{t.common.sampleNotice}</p>
        </div>
        <div className="mt-20">
          <StatsGrid locale={locale} stats={stats} />
        </div>
      </Container>
    </Section>
  );
}

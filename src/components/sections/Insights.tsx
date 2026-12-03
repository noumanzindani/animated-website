import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { InsightCard } from "@/components/ui/InsightCard";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";

/** Journal teaser: one feature story plus two secondary articles. */
export function Insights({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).journal;
  const [feature, ...rest] = getContent(locale).insights;
  return (
    <Section id="journal" aria-labelledby="journal-title" className="border-t border-line">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.eyebrow} index="08" id="journal-title" title={t.title} />
          <AnimatedLink href={localePath(locale, "/insights")}>{t.all}</AnimatedLink>
        </div>
        <Reveal stagger className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <InsightCard locale={locale} article={feature} feature className="lg:col-span-6" />
          <div className="grid gap-16 sm:grid-cols-2 lg:col-span-6 lg:gap-10">
            {rest.map((article) => (
              <InsightCard locale={locale} key={article.slug} article={article} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

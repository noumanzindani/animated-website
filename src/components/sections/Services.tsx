import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceList } from "@/components/ui/ServiceList";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";

export function Services({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).product;
  const { services } = getContent(locale);
  return (
    <Section id="product" tone="dark" aria-labelledby="product-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow={t.eyebrow}
            index="03"
            className="lg:col-span-7"
            id="product-title"
            title={t.title}
          />
          <Reveal as="p" delay={0.15} className="max-w-sm text-subtle text-pretty lg:col-span-4 lg:col-start-9">
            {t.lead}
          </Reveal>
        </div>
        <div className="mt-20">
          <ServiceList locale={locale} services={services} />
        </div>
      </Container>
    </Section>
  );
}

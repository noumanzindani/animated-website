import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Accent } from "@/components/ui/Accent";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";

/** Home: three quick answers, linking to the full FAQ. */
export function QuickAnswers({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home.quick;
  return (
    <Section id="home-quick" aria-labelledby="home-quick-title">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={t.eyebrow} index="06" id="home-quick-title" title={<Accent parts={t.title} />} />
          <AnimatedLink href={localePath(locale, "/faq")} className="mt-10">
            {t.link}
          </AnimatedLink>
        </div>
        <Reveal stagger className="border-t border-line lg:col-span-7 lg:col-start-6">
          {t.items.map((item) => (
            <div key={item.q} data-reveal-item className="group relative border-b border-line py-8 ps-0 transition-[padding] duration-(--duration-base) ease-(--ease-out-expo) hover:ps-6">
              {/* Accent bar slides in from the start side on hover. */}
              <span
                aria-hidden
                className="absolute inset-y-8 start-0 w-1 origin-top scale-y-0 rounded-full bg-highlight transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-y-100"
              />
              <h3 className="font-display text-xl sm:text-2xl">{item.q}</h3>
              <p className="mt-3 max-w-[42rem] text-lg leading-8 text-subtle text-pretty">
                <RichText value={item.a} locale={locale} />
              </p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

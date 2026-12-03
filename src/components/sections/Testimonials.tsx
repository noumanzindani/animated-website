import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, type Locale } from "@/i18n";
import type { Testimonial } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";

function Attribution({ t, locale }: { t: Testimonial; locale: Locale }) {
  return (
    <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-sm">
      <span className="font-medium">{t.name}</span>
      <span className="text-subtle">{t.role}</span>
      <SampleBadge locale={locale} show={t.isSample} />
    </figcaption>
  );
}

/** One lead quote set large, two supporting quotes in columns. */
export function Testimonials({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const [lead, ...rest] = getContent(locale).testimonials;
  return (
    <Section id="voices" aria-labelledby="voices-title">
      <Container>
        <Reveal y={16}>
          <Eyebrow index="07">{d.voices.eyebrow}</Eyebrow>
        </Reveal>
        <h2 id="voices-title" className="sr-only">
          {d.voices.title}
        </h2>
        <figure className="mt-12 lg:ms-[8.333%] lg:max-w-[75%]">
          <TextReveal as="blockquote" className="font-display text-display-md text-balance">
            <span aria-hidden className="me-2 text-accent">
              {d.common.quoteOpen}
            </span>
            {lead.quote}
            <span aria-hidden className="text-accent">
              {d.common.quoteClose}
            </span>
          </TextReveal>
          <Reveal delay={0.3}>
            <Attribution t={lead} locale={locale} />
          </Reveal>
        </figure>
        <Reveal stagger className="mt-24 grid gap-12 border-t border-line pt-12 md:grid-cols-2 lg:ms-[33.333%]">
          {rest.map((t) => (
            <figure key={t.name} data-reveal-item>
              <blockquote className="font-display text-xl leading-snug text-pretty sm:text-2xl">
                {d.common.quoteOpen}
                {t.quote}
                {d.common.quoteClose}
              </blockquote>
              <Attribution t={t} locale={locale} />
            </figure>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

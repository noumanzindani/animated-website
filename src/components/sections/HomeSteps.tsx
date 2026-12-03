import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Accent } from "@/components/ui/Accent";
import { Section } from "@/components/ui/Section";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";

/** Home: how it works, in three steps (tile row). */
export function HomeSteps({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home.steps;
  return (
    <Section id="home-steps" aria-labelledby="home-steps-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.eyebrow} index="02" id="home-steps-title" title={<Accent parts={t.title} />} />
          <AnimatedLink href={localePath(locale, "/how-it-works")}>{t.link}</AnimatedLink>
        </div>
        <Reveal as="ol" stagger className="mt-16 grid gap-4 md:grid-cols-3">
          {t.items.map((step, i) => (
            <li key={step.title} data-reveal-item className="rounded-[1.5rem] bg-mist-deep p-8 sm:p-10">
              <span aria-hidden className="font-display text-display-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-10 font-display text-2xl">{step.title}</h3>
              <p className="mt-4 text-subtle text-pretty">{step.body}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

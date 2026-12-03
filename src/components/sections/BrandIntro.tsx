import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InlineImage } from "@/components/ui/InlineImage";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";
import { ScrubText } from "@/components/animations/ScrubText";

/** Manifesto: one long display statement with inline image chips; words brighten as you read. */
export function BrandIntro({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).manifesto;
  const { images } = getContent(locale);
  const [beforeFirst, beforeSecond, keptWithSecond, leadIn, accent] = t.text;
  return (
    <Section id="manifesto" aria-labelledby="manifesto-title">
      <Container>
        <Reveal y={16}>
          <Eyebrow index="01">{t.eyebrow}</Eyebrow>
        </Reveal>
        <h2 id="manifesto-title" className="sr-only">
          {t.eyebrow}
        </h2>
        <ScrubText className="mt-12 max-w-[22ch] font-display text-display-lg text-balance sm:max-w-[26ch]">
          {beforeFirst}
          <InlineImage image={images.introDeparture} /> {beforeSecond}{" "}
          {/* keep word, image and full stop together so the stop never wraps alone */}
          <span className="whitespace-nowrap">
            {keptWithSecond}
            <InlineImage image={images.peopleHarbor} />.
          </span>{" "}
          {leadIn}{" "}
          <em className="text-accent">{accent}</em>
        </ScrubText>
        <Reveal className="mt-16 grid gap-8 lg:grid-cols-12">
          <p className="max-w-md text-subtle text-pretty lg:col-span-4 lg:col-start-7">
            {t.body}
          </p>
          <div className="lg:col-span-2 lg:col-start-11 lg:justify-self-end">
            <AnimatedLink href={localePath(locale, "/about")}>{t.link}</AnimatedLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

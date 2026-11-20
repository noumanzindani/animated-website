import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InlineImage } from "@/components/ui/InlineImage";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";

/** Manifesto: one long serif statement with inline image chips. */
export function BrandIntro() {
  return (
    <Section id="manifesto" aria-labelledby="manifesto-title">
      <Container>
        <Eyebrow index="01">Manifesto</Eyebrow>
        <h2 id="manifesto-title" className="sr-only">
          Manifesto
        </h2>
        <p className="mt-12 max-w-[22ch] font-display text-display-lg font-light text-balance sm:max-w-[26ch]">
          Money is never just money. It is rent and tuition, a birthday
          <InlineImage image={images.introDeparture} /> across an ocean, a promise kept to someone far{" "}
          {/* keep word, image and full stop together so the stop never wraps alone */}
          <span className="whitespace-nowrap">
            away
            <InlineImage image={images.peopleHarbor} />.
          </span>{" "}
          It deserves to be moved{" "}
          <em className="italic text-accent">with care.</em>
        </p>
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <p className="max-w-md text-subtle text-pretty lg:col-span-4 lg:col-start-7">
            Fastrans began with a simple question: why does sending money to someone you love still feel like
            filling in a form for a stranger?
          </p>
          <div className="lg:col-span-2 lg:col-start-11 lg:justify-self-end">
            <AnimatedLink href="/about">Our story</AnimatedLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}

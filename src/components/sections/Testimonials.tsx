import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Section } from "@/components/ui/Section";
import { testimonials } from "@/data/company";
import type { Testimonial } from "@/types";

function Attribution({ t }: { t: Testimonial }) {
  return (
    <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-sm">
      <span className="font-medium">{t.name}</span>
      <span className="text-subtle">{t.role}</span>
      <SampleBadge show={t.isSample} />
    </figcaption>
  );
}

/** One lead quote set large, two supporting quotes in columns. */
export function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <Section id="voices" aria-labelledby="voices-title">
      <Container>
        <Eyebrow index="07">Voices</Eyebrow>
        <h2 id="voices-title" className="sr-only">
          What customers say
        </h2>
        <figure className="mt-12 lg:ml-[8.333%] lg:max-w-[75%]">
          <blockquote className="font-display text-display-md font-light text-balance">
            <span aria-hidden className="mr-2 text-accent">
              “
            </span>
            {lead.quote}
            <span aria-hidden className="text-accent">
              ”
            </span>
          </blockquote>
          <Attribution t={lead} />
        </figure>
        <div className="mt-24 grid gap-12 border-t border-line pt-12 md:grid-cols-2 lg:ml-[33.333%]">
          {rest.map((t) => (
            <figure key={t.name}>
              <blockquote className="font-display text-xl leading-snug text-pretty sm:text-2xl">“{t.quote}”</blockquote>
              <Attribution t={t} />
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

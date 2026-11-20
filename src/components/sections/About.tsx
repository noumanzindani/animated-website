import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";

/** Asymmetric split: narrow text column, wide image bleeding to the right gutter. */
export function About() {
  return (
    <Section id="about" tone="deep" aria-labelledby="about-title">
      <Container className="grid gap-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            index="02"
            title={<span id="about-title">Built for the people between places.</span>}
          />
          <div className="mt-10 max-w-md space-y-5 text-subtle text-pretty">
            <p>
              Millions of people live with one foot in two places: working in one country, caring for family in
              another, building businesses that ignore borders.
            </p>
            <p>
              We design Fastrans for them, with the restraint of a private bank and the ease of the apps they
              already love.
            </p>
          </div>
          <AnimatedLink href="/about" className="mt-10">
            More about Fastrans
          </AnimatedLink>
        </div>
        <figure className="lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
            <Image
              src={images.aboutColumns.src}
              alt={images.aboutColumns.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 flex justify-between text-xs text-subtle">
            <span>Structure, rhythm, restraint.</span>
            <span>Sample imagery</span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}

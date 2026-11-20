import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";
import { principles } from "@/data/company";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { FocusList } from "@/components/animations/FocusList";

/**
 * Security and trust story. On desktop the image stays put (CSS sticky, no
 * JS pinning) while the principles scroll past, each brightening as it
 * reaches the middle of the viewport. Mobile: image, then the list.
 */
export function Approach({ index = "05" }: { index?: string }) {
  return (
    <Section id="security" tone="dark" aria-labelledby="security-title">
      <Container className="grid gap-16 lg:grid-cols-12">
        <figure className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <ImageReveal className="aspect-[3/4] rounded-sm lg:aspect-[4/5] lg:max-h-[calc(100svh-9rem)]">
            <Image
              src={images.securityArches.src}
              alt={images.securityArches.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="Security"
            index={index}
            id="security-title"
            title="Trust, designed in."
            lead="Protection should reassure, not interrupt. Three principles shape every decision we make."
          />
          <p className="mt-6 flex items-center gap-3 text-xs text-subtle">
            <SampleBadge /> These principles describe design intent, not certified controls.
          </p>
          <FocusList className="mt-16 border-t border-line">
            {principles.map((principle, i) => (
              <li key={principle.title} data-focus-item className="grid gap-4 border-b border-line py-10 sm:grid-cols-[5rem_1fr] lg:py-24">
                <span className="font-display text-display-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-display-sm">{principle.title}</h3>
                  <p className="mt-4 max-w-md text-subtle text-pretty">{principle.body}</p>
                </div>
              </li>
            ))}
          </FocusList>
        </div>
      </Container>
    </Section>
  );
}

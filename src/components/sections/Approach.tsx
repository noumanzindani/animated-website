import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";
import { principles } from "@/data/company";

/**
 * Security and trust story. Phase 6 pins the image on desktop while the
 * principles scroll past. Statically it is a two-column composition.
 */
export function Approach({ index = "05" }: { index?: string }) {
  return (
    <Section id="security" tone="dark" aria-labelledby="security-title">
      <Container className="grid gap-16 lg:grid-cols-12">
        <figure className="relative aspect-[3/4] overflow-hidden rounded-sm lg:col-span-5">
          <Image
            src={images.securityArches.src}
            alt={images.securityArches.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="Security"
            index={index}
            title={<span id="security-title">Trust, designed in.</span>}
            lead="Protection should reassure, not interrupt. Three principles shape every decision we make."
          />
          <p className="mt-6 flex items-center gap-3 text-xs text-subtle">
            <SampleBadge /> These principles describe design intent, not certified controls.
          </p>
          <ol className="mt-16 border-t border-line">
            {principles.map((principle, i) => (
              <li key={principle.title} className="grid gap-4 border-b border-line py-10 sm:grid-cols-[5rem_1fr]">
                <span className="font-display text-display-sm font-light text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-display-sm">{principle.title}</h3>
                  <p className="mt-4 max-w-md text-subtle text-pretty">{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

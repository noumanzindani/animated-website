import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Approach } from "@/components/sections/Approach";
import { Statistics } from "@/components/sections/Statistics";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { images } from "@/data/images";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Why Fastrans exists, and the principles behind it. Sample content.",
  path: "/about",
});

const story = [
  "Fastrans was imagined for the people who live between places: the nurse sending support home, the designer paid by clients on three continents, the studio whose team never shares a time zone.",
  "Their money crosses borders as easily as their lives do. The tools they use rarely reflect that. Costs hide in exchange rates, transfers vanish into processing, and every screen asks for trust without earning it.",
  "We believe moving money should feel considered and calm, the way a well-run private bank feels, without the exclusivity. That belief shapes everything, from the words we choose to the steps we show.",
];

export default function AboutPage() {
  return (
    <PageShell
      className="pb-0!" // ContactCTA runs straight into the footer
      eyebrow="About"
      title={
        <>
          Built for the people <em className="text-accent">between places.</em>
        </>
      }
      lead="A money transfer app designed with the restraint of a private bank and the ease of the apps people already love."
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge /> This story is illustrative sample content.
        </p>
      }
    >
      <Container className="grid gap-16 lg:grid-cols-12">
        <figure className="relative aspect-[4/5] overflow-hidden rounded-sm lg:col-span-5">
          <Image
            src={images.introDeparture.src}
            alt={images.introDeparture.alt}
            fill
            loading="eager" // partly above the fold on desktop: LCP candidate
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </figure>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
          <Prose paragraphs={story} />
        </div>
      </Container>
      <div className="mt-section">
        <Approach index="01" />
        <Statistics index="02" />
        <ContactCTA />
      </div>
    </PageShell>
  );
}

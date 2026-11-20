import Link from "next/link";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" eyebrow="About">
      <div className="grid gap-12 md:grid-cols-2 md:items-end">
        <div>
          <TextReveal as="h2" className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Placeholder statement about the company and its mission.
          </TextReveal>
          <Link href="/about" className="mt-8 inline-block underline underline-offset-4">
            More about us
          </Link>
        </div>
        <ImageReveal alt="Team at work (placeholder)" className="aspect-[4/5]" />
      </div>
    </Section>
  );
}

import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Section } from "@/components/ui/Section";

export function ContactCTA() {
  return (
    <Section id="contact" className="text-center">
      <TextReveal as="h2" className="mx-auto max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
        Have a project in mind?
      </TextReveal>
      <div className="mt-12">
        <MagneticButton href="/contact" className="h-20 px-12 text-lg">
          Get in touch
        </MagneticButton>
      </div>
    </Section>
  );
}

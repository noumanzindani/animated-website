import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { ButtonLink } from "@/components/ui/Button";

// Dev-only design system reference. 404s in production builds.
export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const swatches = [
  ["obsidian", "#111111", "bg-obsidian"],
  ["obsidian-soft", "#1a1a19", "bg-obsidian-soft"],
  ["ivory", "#f3f0e9", "bg-ivory"],
  ["ivory-deep", "#e9e4d9", "bg-ivory-deep"],
  ["stone", "#b8b2a6", "bg-stone"],
  ["muted", "#77766f (decor only)", "bg-muted"],
  ["muted-ink", "#65645e (text)", "bg-muted-ink"],
  ["champagne", "#a48b67 (decor only)", "bg-champagne"],
  ["champagne-ink", "#786244 (text)", "bg-champagne-ink"],
  ["champagne-light", "#c9b48f (text on dark)", "bg-champagne-light"],
] as const;

function Specimen() {
  return (
    <div className="space-y-16">
      <SectionHeading
        eyebrow="Typography"
        index="01"
        size="lg"
        title={
          <>
            Money, moved <em className="italic text-accent">with care.</em>
          </>
        }
        lead="Fraunces for display, Inter Tight for text. Lead paragraphs are set at a fluid size between 18 and 24 pixels."
      />
      <div className="space-y-4">
        <p className="font-display text-display-xl font-light">Display XL</p>
        <p className="font-display text-display-lg font-light">Display Large</p>
        <p className="font-display text-display-md">Display Medium</p>
        <p className="font-display text-display-sm">Display Small</p>
        <p className="max-w-prose text-base leading-7">
          Body text. Sending money should feel as considered as writing a letter, and as simple as sending a
          message. Every cost and every step is shown before you confirm.
        </p>
        <p className="text-sm text-subtle">Secondary text uses the subtle token, which is AA-compliant on both themes.</p>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <ButtonLink href="#">Download the app</ButtonLink>
        <ButtonLink href="#" variant="outline">
          Talk to sales
        </ButtonLink>
        <AnimatedLink href="#">Animated link →</AnimatedLink>
        <SampleBadge />
        <Eyebrow>Eyebrow label</Eyebrow>
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main" className="pt-32">
      <Container className="pb-24">
        <Specimen />
        <div className="mt-24 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {swatches.map(([name, hex, cls]) => (
            <div key={name}>
              <div className={`aspect-square rounded-sm border border-line ${cls}`} />
              <p className="mt-2 text-sm font-medium">{name}</p>
              <p className="text-xs text-subtle">{hex}</p>
            </div>
          ))}
        </div>
      </Container>
      <section data-theme="dark" className="bg-background py-24 text-foreground">
        <Container>
          <Specimen />
        </Container>
      </section>
    </main>
  );
}

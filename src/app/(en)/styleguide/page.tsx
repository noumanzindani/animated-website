import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotBadge } from "@/components/ui/SlotBadge";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { ButtonLink } from "@/components/ui/Button";
import Image from "next/image";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Parallax } from "@/components/animations/Parallax";
import { CountUp } from "@/components/animations/CountUp";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Marquee } from "@/components/animations/Marquee";
import { Emblem, Logo } from "@/components/ui/Logo";
import { images } from "@/data/images";

// Dev-only design system reference. 404s in production builds.
export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const swatches = [
  ["navy", "#101d36 Midnight Navy", "bg-navy"],
  ["navy-soft", "#16264a", "bg-navy-soft"],
  ["navy-deep", "#0a1426", "bg-navy-deep"],
  ["teal", "#00bfa6 (text on navy only)", "bg-teal"],
  ["teal-ink", "#007366 (teal text on light)", "bg-teal-ink"],
  ["lime", "#a6e85b (text on navy only)", "bg-lime"],
  ["mist", "#f4f6f5", "bg-mist"],
  ["mist-deep", "#e6ecea", "bg-mist-deep"],
  ["slate", "#5a6475 (subtle on light)", "bg-slate"],
  ["slate-light", "#97a3b8 (subtle on navy)", "bg-slate-light"],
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
            Money, moved <em className="text-accent">with care.</em>
          </>
        }
        lead="Sora for display, Inter Tight for text. Lead paragraphs are set at a fluid size between 18 and 24 pixels."
      />
      <div className="space-y-4">
        <p className="font-display text-display-xl">Display XL</p>
        <p className="font-display text-display-lg">Display Large</p>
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
        <SlotBadge kind="fill" slotKey="styleguide.example" locale="en" />
        <SlotBadge kind="legal" slotKey="styleguide.example" locale="en" />
        <SlotBadge kind="counsel" slotKey="styleguide.example" locale="en" />
        <Eyebrow>Eyebrow label</Eyebrow>
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main" tabIndex={-1} className="outline-none pt-32">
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
          <div className="mt-16 flex items-center gap-10">
            <Logo />
            <Emblem className="w-24" />
          </div>
        </Container>
      </section>
      <MotionLab />
    </main>
  );
}

/** Phase 4 motion primitives, each in isolation, for QA. */
function MotionLab() {
  return (
    <Container className="space-y-40 py-40">
      <p className="text-eyebrow uppercase text-subtle">Motion lab: scroll to trigger</p>
      <TextReveal as="h2" split="chars" className="font-display text-display-lg" id="lab-chars">
        Characters reveal
      </TextReveal>
      <TextReveal as="h2" split="words" className="font-display text-display-md" id="lab-words">
        Words rise into their line masks, one after another.
      </TextReveal>
      <TextReveal className="max-w-2xl text-lead text-subtle" id="lab-lines">
        Lines reveal for paragraphs. Each line is masked so the text rises from behind an invisible edge,
        which keeps long copy readable while it animates.
      </TextReveal>
      <Reveal stagger className="grid grid-cols-3 gap-6" >
        {["One", "Two", "Three"].map((t) => (
          <div key={t} data-reveal-item className="rounded-sm bg-mist-deep p-10 font-display text-display-sm">
            {t}
          </div>
        ))}
      </Reveal>
      <div className="grid gap-10 md:grid-cols-2">
        <ImageReveal className="aspect-[4/5] rounded-media">
          <Image src={images.aboutNileBoat.src} alt={images.aboutNileBoat.alt} fill sizes="50vw" className="object-cover" />
        </ImageReveal>
        <Parallax className="aspect-[4/5] rounded-media" speed={14}>
          <Image src={images.trustArcade.src} alt={images.trustArcade.alt} fill sizes="50vw" className="object-cover" />
        </Parallax>
      </div>
      <p className="font-display text-display-lg" id="lab-count">
        <CountUp value={4.8} />
        <span className="text-accent">/5</span>
      </p>
      <MagneticButton>
        <ButtonLink href="#">Magnetic button</ButtonLink>
      </MagneticButton>
      <Marquee className="font-display text-display-sm" seconds={20}>
        {["Marquee", "scroll to speed up", "reverses on scroll up"].map((t) => (
          <span key={t} className="mx-8 whitespace-nowrap">
            {t}
          </span>
        ))}
      </Marquee>
    </Container>
  );
}

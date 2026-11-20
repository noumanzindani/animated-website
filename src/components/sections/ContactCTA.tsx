import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";

/** Closing call to action on a dark silk texture (soft source image suits full-bleed here). */
export function ContactCTA() {
  return (
    <section
      id="begin"
      data-theme="dark"
      aria-labelledby="begin-title"
      className="relative isolate overflow-hidden bg-background py-section text-foreground"
    >
      <Image
        src={images.textureSilk.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-35"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian via-obsidian/40 to-obsidian" />
      <Container className="flex flex-col items-center text-center">
        <Eyebrow index="09">Begin</Eyebrow>
        <h2 id="begin-title" className="mt-10 max-w-[12ch] font-display text-display-xl font-light text-balance">
          Ready when <em className="italic text-accent">you are.</em>
        </h2>
        <p className="mt-10 max-w-md text-lead text-subtle text-pretty">
          Join the early access list, or talk to us about Fastrans for your business.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact">Get early access</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Talk to sales
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { getContent } from "@/data";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";

/** Closing call to action on a dark silk texture (soft source image suits full-bleed here). */
export function ContactCTA({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { images } = getContent(locale);
  return (
    <section
      id="begin"
      data-theme="dark"
      aria-labelledby="begin-title"
      className="relative isolate overflow-hidden bg-background py-section text-foreground"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Parallax className="size-full" speed={18}>
          <Image src={images.textureSilk.src} alt="" fill sizes="100vw" className="object-cover opacity-35" />
        </Parallax>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/40 to-navy" />
      <Container className="flex flex-col items-center text-center">
        <Reveal y={16}>
          <Eyebrow index="09">{t.begin.eyebrow}</Eyebrow>
        </Reveal>
        <TextReveal as="h2" id="begin-title" split="words" className="mt-10 max-w-[12ch] font-display text-display-xl text-balance">
          {t.begin.title[0]} <em className="text-accent">{t.begin.title[1]}</em>
        </TextReveal>
        <Reveal delay={0.25} className="mt-10 flex flex-col items-center">
          <p className="max-w-md text-lead text-subtle text-pretty">
            {t.begin.lead}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <MagneticButton>
              <ButtonLink href={localePath(locale, "/contact")}>{t.common.getEarlyAccess}</ButtonLink>
            </MagneticButton>
            <ButtonLink href={localePath(locale, "/contact")} variant="outline">
              {t.begin.sales}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

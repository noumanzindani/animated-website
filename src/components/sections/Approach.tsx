import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { FocusList } from "@/components/animations/FocusList";
import { Reveal } from "@/components/animations/Reveal";

/**
 * Home: "Trust, designed in." On desktop the image stays put (CSS sticky, no
 * JS pinning) while the three points scroll past, each brightening as it
 * reaches the middle of the viewport. Mobile: image, then the list.
 */
export function Approach({ locale, index = "05" }: { locale: Locale; index?: string }) {
  const t = getPageCopy(locale).home.trust;
  const { images } = getContent(locale);
  return (
    <Section id="home-trust" tone="dark" aria-labelledby="home-trust-title">
      <Container className="grid gap-16 lg:grid-cols-12">
        <figure className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <ImageReveal className="aspect-[3/4] rounded-sm lg:aspect-[4/5] lg:max-h-[calc(100svh-9rem)]">
            <Image src={images.securityArches.src} alt={images.securityArches.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </ImageReveal>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow={t.eyebrow} index={index} id="home-trust-title" title={t.title} />
          <FocusList className="mt-16 border-t border-line">
            {t.items.map((item, i) => (
              <li key={item.title} data-focus-item className="grid gap-4 border-b border-line py-10 sm:grid-cols-[5rem_1fr] lg:py-20">
                <span className="font-display text-display-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-display-sm">{item.title}</h3>
                  <p className="mt-4 max-w-md text-subtle text-pretty">
                    <RichText value={item.body} locale={locale} />
                  </p>
                </div>
              </li>
            ))}
          </FocusList>
          <Reveal className="mt-12 space-y-8">
            <p className="max-w-md text-subtle text-pretty">
              <RichText value={t.licence} locale={locale} />
            </p>
            <AnimatedLink href={localePath(locale, "/about#about-safe")}>{t.link}</AnimatedLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

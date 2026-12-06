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
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";

/** Home: who Fastrans is for. Asymmetric split, image bleeding to the end gutter. */
export function About({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home.who;
  const { images } = getContent(locale);
  return (
    <Section id="home-who" tone="deep" aria-labelledby="home-who-title">
      <Container className="grid gap-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={t.eyebrow} index="01" id="home-who-title" title={t.title} />
          <Reveal className="mt-10 max-w-md space-y-5 text-subtle text-pretty">
            {t.body.map((paragraph, i) => (
              <p key={i}>
                <RichText value={paragraph} locale={locale} />
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <AnimatedLink href={localePath(locale, "/where-we-send#send-from")} className="mt-10">
              {t.link}
            </AnimatedLink>
          </Reveal>
        </div>
        <figure className="relative lg:col-span-6 lg:col-start-7">
          <ImageReveal direction="left" className="aspect-[5/4] rounded-media">
            <Parallax className="size-full" speed={12}>
              <Image
                src={images.homeFamily.src}
                alt={images.homeFamily.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: images.homeFamily.position }}
              />
            </Parallax>
          </ImageReveal>
          {/* Floating label chip over the photo's lower start corner. */}
          <Reveal y={24} delay={0.6} className="absolute -bottom-5 start-5 sm:start-8">
            <p className="float-bob flex items-center gap-3 rounded-full bg-navy px-5 py-3 text-sm text-mist shadow-xl shadow-navy/25">
              <span aria-hidden className="size-2 rounded-full bg-lime" />
              {t.eyebrow}
            </p>
          </Reveal>
        </figure>
      </Container>
    </Section>
  );
}

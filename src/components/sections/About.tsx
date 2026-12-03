import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/data";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";

/** Asymmetric split: narrow text column, wide image bleeding to the right gutter. */
export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const { images } = getContent(locale);
  return (
    <Section id="about" tone="deep" aria-labelledby="about-title">
      <Container className="grid gap-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={t.eyebrow}
            index="02"
            id="about-title"
            title={t.title}
          />
          <Reveal className="mt-10 max-w-md space-y-5 text-subtle text-pretty">
            {t.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <AnimatedLink href={localePath(locale, "/about")} className="mt-10">
              {t.link}
            </AnimatedLink>
          </Reveal>
        </div>
        <figure className="lg:col-span-6 lg:col-start-7">
          <ImageReveal direction="left" className="aspect-[5/4] rounded-sm">
            <Parallax className="size-full" speed={12}>
              <Image
                src={images.aboutColumns.src}
                alt={images.aboutColumns.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </ImageReveal>
          <figcaption className="mt-4 flex justify-between text-xs text-subtle">
            <span>{t.caption}</span>
            <span>{t.imageNote}</span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}

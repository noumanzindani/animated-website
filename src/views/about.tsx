import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Accent } from "@/components/ui/Accent";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { RichText } from "@/components/ui/RichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { PageFigure } from "@/components/ui/PageFigure";
import { getContent } from "@/data";
import { getPageCopy } from "@/i18n/pages";
import type { Locale } from "@/i18n";

const PATH = "/about";

export function aboutMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).about;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: PATH });
}

export function AboutView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).about;
  const { images } = getContent(locale);
  return (
    <PageShell
      className="pb-0!" // the closing band runs straight into the footer
      notice={<DraftNotice path={PATH} locale={locale} />}
      eyebrow={t.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={t.lead}
    >
      <section id="about-why" aria-labelledby="about-why-title">
        <Container className="grid gap-16 lg:grid-cols-12">
          <figure className="relative aspect-[4/5] overflow-hidden rounded-media lg:col-span-5">
            <Image
              src={images.aboutNileBoat.src}
              alt={images.aboutNileBoat.alt}
              style={{ objectPosition: images.aboutNileBoat.position }}
              fill
              loading="eager" // partly above the fold on desktop: LCP candidate
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </figure>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <SectionHeading id="about-why-title" size="sm" title={<Accent parts={t.why.title} />} />
            <Blocks blocks={t.why.blocks} locale={locale} className="mt-8" />
          </div>
        </Container>
      </section>
      <div className="mt-section">
        <CopySection id="about-serve" tone="deep" title={t.serve.title}>
          <Blocks blocks={t.serve.blocks} locale={locale} />
        </CopySection>
        <CopySection id="about-work" eyebrow={t.work.eyebrow} title={t.work.title}>
          <ul className="border-t border-line">
            {t.work.items.map((item) => (
              <li key={item.title} className="border-b border-line py-6">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-2 max-w-[42rem] text-lg leading-8 text-subtle text-pretty">
                  <RichText value={item.body} locale={locale} />
                </p>
              </li>
            ))}
          </ul>
        </CopySection>
        <CopySection id="about-safe" tone="deep" title={t.safe.title}>
          <Blocks blocks={t.safe.blocks} locale={locale} />
        </CopySection>
        <CopySection id="about-team" title={t.team.title} className="pb-16!">
          <Blocks blocks={t.team.blocks} locale={locale} />
        </CopySection>
        <PageFigure image={images.teamStreet} className="pb-section" />
        <ClosingCTA locale={locale} secondary="contact" />
      </div>
    </PageShell>
  );
}

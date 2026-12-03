import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Accent } from "@/components/ui/Accent";
import { Approach } from "@/components/sections/Approach";
import { Statistics } from "@/components/sections/Statistics";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getContent } from "@/data";
import { getDictionary, type Locale } from "@/i18n";

export function aboutMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.about;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/about" });
}

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.about;
  const { images } = getContent(locale);
  return (
    <PageShell
      className="pb-0!" // ContactCTA runs straight into the footer
      eyebrow={t.title}
      title={<Accent parts={t.heading} />}
      lead={t.lead}
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge locale={locale} /> {t.sampleNote}
        </p>
      }
    >
      <Container className="grid gap-16 lg:grid-cols-12">
        <figure className="relative aspect-[4/5] overflow-hidden rounded-sm lg:col-span-5">
          <Image
            src={images.introDeparture.src}
            alt={images.introDeparture.alt}
            fill
            loading="eager" // partly above the fold on desktop: LCP candidate
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </figure>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
          <Prose paragraphs={t.story} />
        </div>
      </Container>
      <div className="mt-section">
        <Approach locale={locale} index="01" />
        <Statistics locale={locale} index="02" />
        <ContactCTA locale={locale} />
      </div>
    </PageShell>
  );
}

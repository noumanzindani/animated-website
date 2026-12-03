import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Container } from "@/components/ui/Container";
import { Blocks } from "@/components/ui/Blocks";
import { NextLink } from "@/components/ui/NextLink";
import { InsightCard } from "@/components/ui/InsightCard";
import { Accent } from "@/components/ui/Accent";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { getContent } from "@/data";
import { liveGuides, type Guide } from "@/data/guides";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

type SlugParams = Promise<{ slug: string }>;

const findGuide = (slug: string): Guide | undefined => liveGuides().find((g) => g.slug === slug);

export function insightsMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).journal;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: "/insights" });
}

export function InsightsView({ locale }: { locale: Locale }) {
  const { journal, guides } = getPageCopy(locale);
  const { images } = getContent(locale);
  const cursor = getDictionary(locale).common.cursor.read;
  const [feature, ...rest] = liveGuides();
  const card = (g: Guide) => ({
    href: localePath(locale, `/insights/${g.slug}`),
    title: guides[g.slug].heading.join(" "),
    summary: guides[g.slug].meta.description,
    image: images[g.image],
    label: journal.eyebrow,
    cursor,
  });
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path="/insights" locale={locale} />}
      eyebrow={journal.eyebrow}
      title={<Accent parts={journal.heading} />}
      lead={journal.lead}
    >
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        {feature && <InsightCard {...card(feature)} feature eager headingLevel="h2" className="lg:col-span-7" />}
        <div className="grid gap-16 lg:col-span-4 lg:col-start-9">
          {rest.map((g) => (
            <InsightCard key={g.slug} {...card(g)} headingLevel="h2" />
          ))}
        </div>
      </Container>
      <div className="mt-section">
        <ClosingCTA locale={locale} secondary="how" />
      </div>
    </PageShell>
  );
}

export const insightParams = () => liveGuides().map((g) => ({ slug: g.slug }));

export async function insightMetadata(locale: Locale, params: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return { title: getDictionary(locale).meta.notFoundTitle, robots: { index: false } };
  const { meta } = getPageCopy(locale).guides[guide.slug];
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: `/insights/${slug}`, type: "article" });
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export function InsightView({ locale, params }: { locale: Locale; params: SlugParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <InsightDetail locale={locale} params={params} />
    </Suspense>
  );
}

async function InsightDetail({ locale, params }: { locale: Locale; params: SlugParams }) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const { guides, journal } = getPageCopy(locale);
  const common = getDictionary(locale).common;
  const t = guides[guide.slug];
  const live = liveGuides();
  const next = live[(live.findIndex((g) => g.slug === guide.slug) + 1) % live.length];
  const image = getContent(locale).images[guide.image];
  const path = `/insights/${guide.slug}`;

  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={path} locale={locale} />}
      eyebrow={journal.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={<Blocks blocks={t.lead} locale={locale} className="text-lead leading-[inherit] text-subtle" />}
      aside={
        <div className="space-y-4 text-sm">
          <div>
            <p className="text-subtle">{common.lastChecked}</p>
            <Blocks blocks={t.checked} locale={locale} className="mt-1 text-sm leading-6 text-foreground" />
          </div>
          {"note" in t && t.note && (
            <p className="border-s-2 border-accent ps-3 text-subtle">
              <span className="font-semibold text-foreground">{common.note}: </span>
              {t.note}
            </p>
          )}
        </div>
      }
    >
      <Container>
        <figure className="relative aspect-[16/9] overflow-hidden rounded-sm lg:ms-[16.666%] lg:w-2/3">
          <Image src={image.src} alt={image.alt} fill loading="eager" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </figure>
        <article className="mt-20 space-y-16 lg:ms-[25%] lg:w-7/12">
          {t.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="font-display text-display-sm">
                {section.title}
              </h2>
              <Blocks blocks={section.blocks} locale={locale} className="mt-6" />
            </section>
          ))}
        </article>
      </Container>
      {next && next.slug !== guide.slug && (
        <NextLink href={localePath(locale, `/insights/${next.slug}`)} label={journal.next} title={guides[next.slug].heading.join(" ")} />
      )}
      <div className="mt-section">
        <ClosingCTA locale={locale} secondary="faq" />
      </div>
    </PageShell>
  );
}

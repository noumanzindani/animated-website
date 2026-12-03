import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { NextLink } from "@/components/ui/NextLink";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { InsightCard } from "@/components/ui/InsightCard";
import { Accent } from "@/components/ui/Accent";
import { getContent, getInsight } from "@/data";
import { fill, getDictionary, localePath, type Locale } from "@/i18n";
import { formatDate } from "@/lib/utils";

type SlugParams = Promise<{ slug: string }>;

export function insightsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.insights;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/insights" });
}

export function InsightsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.insights;
  const [feature, ...rest] = getContent(locale).insights;
  return (
    <PageShell eyebrow={t.title} title={<Accent parts={t.heading} />} lead={t.lead}>
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <InsightCard locale={locale} article={feature} feature eager headingLevel="h2" className="lg:col-span-7" />
        <div className="grid gap-16 lg:col-span-4 lg:col-start-9">
          {rest.map((article) => (
            <InsightCard key={article.slug} locale={locale} article={article} headingLevel="h2" />
          ))}
        </div>
      </Container>
    </PageShell>
  );
}

export const insightParams = () => getContent("en").insights.map((item) => ({ slug: item.slug }));

export async function insightMetadata(locale: Locale, params: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const item = getInsight(locale, slug);
  if (!item) return { title: getDictionary(locale).meta.notFoundTitle };
  return pageMetadata({ locale, title: item.title, description: item.summary, path: `/insights/${slug}`, type: "article" });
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
  const item = getInsight(locale, slug);
  if (!item) notFound();
  const { insights } = getContent(locale);
  const next = insights[(insights.findIndex((i) => i.slug === item.slug) + 1) % insights.length];
  const t = getDictionary(locale).pages.insights;

  return (
    <PageShell
      eyebrow={fill(t.eyebrowDetail, { category: item.category })}
      title={item.title}
      lead={item.summary}
      aside={
        <>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-subtle">{t.published}</dt>
              <dd className="mt-1">
                <time dateTime={item.date}>{formatDate(item.date, locale)}</time>
              </dd>
            </div>
            <div>
              <dt className="text-subtle">{t.readingTime}</dt>
              <dd className="mt-1">{fill(t.minutes, { n: item.readingMinutes })}</dd>
            </div>
          </dl>
          {/* Outside the <dl>: a definition list may only contain dt/dd groups. */}
          <div className="mt-4">
            <SampleBadge locale={locale} show={item.isSample} />
          </div>
        </>
      }
    >
      <Container>
        <figure className="relative aspect-[16/9] overflow-hidden rounded-sm lg:ms-[16.666%] lg:w-2/3">
          <Image src={item.image.src} alt={item.image.alt} fill loading="eager" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </figure>
        <article className="mt-20 lg:ms-[25%]">
          <Prose paragraphs={item.body} />
        </article>
      </Container>
      <NextLink href={localePath(locale, `/insights/${next.slug}`)} label={t.next} title={next.title} />
    </PageShell>
  );
}

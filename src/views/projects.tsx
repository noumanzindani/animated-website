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
import { StoryCard } from "@/components/ui/StoryCard";
import { Accent } from "@/components/ui/Accent";
import { getContent, getProject } from "@/data";
import { fill, getDictionary, localePath, type Locale } from "@/i18n";

type SlugParams = Promise<{ slug: string }>;

export function projectsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.projects;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/projects" });
}

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.projects;
  return (
    <PageShell
      eyebrow={t.title}
      title={<Accent parts={t.heading} />}
      lead={t.lead}
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge locale={locale} /> {t.sampleNote}
        </p>
      }
    >
      <Container className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {getContent(locale).projects.map((story, i) => (
          <StoryCard
            key={story.slug}
            locale={locale}
            story={story}
            index={i}
            eager={i === 0}
            headingLevel="h2"
            className={i === 1 ? "lg:mt-24" : undefined}
          />
        ))}
      </Container>
    </PageShell>
  );
}

export const projectParams = () => getContent("en").projects.map((item) => ({ slug: item.slug }));

export async function projectMetadata(locale: Locale, params: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const item = getProject(locale, slug);
  if (!item) return { title: getDictionary(locale).meta.notFoundTitle };
  return pageMetadata({ locale, title: item.title, description: item.summary, path: `/projects/${slug}`, type: "article" });
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export function ProjectView({ locale, params }: { locale: Locale; params: SlugParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectDetail locale={locale} params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ locale, params }: { locale: Locale; params: SlugParams }) {
  const { slug } = await params;
  const item = getProject(locale, slug);
  if (!item) notFound();
  const { projects } = getContent(locale);
  const next = projects[(projects.findIndex((p) => p.slug === item.slug) + 1) % projects.length];
  const t = getDictionary(locale).pages.projects;

  return (
    <PageShell
      eyebrow={fill(t.eyebrowDetail, { audience: item.audience })}
      title={item.title}
      lead={item.summary}
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge locale={locale} show={item.isSample} /> {t.detailNote}
        </p>
      }
    >
      <Container>
        {/* 960px source: framed at about 2/3 width instead of full-bleed */}
        <figure className="relative aspect-[3/2] overflow-hidden rounded-sm lg:w-2/3">
          <Image src={item.image.src} alt={item.image.alt} fill loading="eager" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </figure>
        <Prose paragraphs={item.body} className="mt-20 lg:ms-[41.666%]" />
      </Container>
      <NextLink href={localePath(locale, `/projects/${next.slug}`)} label={t.next} title={next.title} />
    </PageShell>
  );
}

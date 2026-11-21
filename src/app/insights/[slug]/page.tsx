import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { NextLink } from "@/components/ui/NextLink";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { insights, getInsight } from "@/data/insights";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getInsight(slug);
  if (!item) return { title: "Not found" };
  return pageMetadata({ title: item.title, description: item.summary, path: `/insights/${slug}`, type: "article" });
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export default function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <InsightDetail params={params} />
    </Suspense>
  );
}

async function InsightDetail({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  const item = getInsight(slug);
  if (!item) notFound();
  const next = insights[(insights.indexOf(item) + 1) % insights.length];

  return (
    <PageShell
      eyebrow={`Journal · ${item.category}`}
      title={item.title}
      lead={item.summary}
      aside={
        <>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-subtle">Published</dt>
            <dd className="mt-1">
              <time dateTime={item.date}>{formatDate(item.date)}</time>
            </dd>
          </div>
          <div>
            <dt className="text-subtle">Reading time</dt>
            <dd className="mt-1">{item.readingMinutes} minutes</dd>
          </div>
        </dl>
        {/* Outside the <dl>: a definition list may only contain dt/dd groups. */}
        <div className="mt-4">
          <SampleBadge show={item.isSample} />
        </div>
        </>
      }
    >
      <Container>
        <figure className="relative aspect-[16/9] overflow-hidden rounded-sm lg:ml-[16.666%] lg:w-2/3">
          <Image src={item.image.src} alt={item.image.alt} fill loading="eager" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </figure>
        <article className="mt-20 lg:ml-[25%]">
          <Prose paragraphs={item.body} />
        </article>
      </Container>
      <NextLink href={`/insights/${next.slug}`} label="Read next" title={next.title} />
    </PageShell>
  );
}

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
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) return { title: "Not found" };
  return pageMetadata({ title: item.title, description: item.summary, path: `/projects/${slug}`, type: "article" });
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) notFound();
  const next = projects[(projects.indexOf(item) + 1) % projects.length];

  return (
    <PageShell
      eyebrow={`Story · ${item.audience}`}
      title={item.title}
      lead={item.summary}
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge show={item.isSample} /> An illustrative scenario, not a real customer.
        </p>
      }
    >
      <Container>
        {/* 960px source: framed at about 2/3 width instead of full-bleed */}
        <figure className="relative aspect-[3/2] overflow-hidden rounded-sm lg:w-2/3">
          <Image src={item.image.src} alt={item.image.alt} fill loading="eager" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </figure>
        <Prose paragraphs={item.body} className="mt-20 lg:ml-[41.666%]" />
      </Container>
      <NextLink href={`/projects/${next.slug}`} label="Next story" title={next.title} />
    </PageShell>
  );
}

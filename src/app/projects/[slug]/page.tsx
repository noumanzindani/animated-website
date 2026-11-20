import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProject(slug)?.title ?? "Not found" };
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

  return (
    <PageShell title={item.title} intro={item.summary}>
      <div className="max-w-2xl space-y-6 leading-7">
        {item.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </PageShell>
  );
}

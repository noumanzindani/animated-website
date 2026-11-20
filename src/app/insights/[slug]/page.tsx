import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { insights, getInsight } from "@/data/insights";

export function generateStaticParams() {
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getInsight(slug)?.title ?? "Not found" };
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

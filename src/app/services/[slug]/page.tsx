import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getService(slug)?.title ?? "Not found" };
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

async function ServiceDetail({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const item = getService(slug);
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

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { NextLink } from "@/components/ui/NextLink";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getService(slug);
  if (!item) return { title: "Not found" };
  return pageMetadata({ title: item.title, description: item.summary, path: `/services/${slug}` });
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
  const next = services[(services.indexOf(item) + 1) % services.length];

  return (
    <PageShell eyebrow={`Product · ${item.index}`} title={item.title} lead={item.summary}>
      <Container className="grid gap-16 lg:grid-cols-12">
        <Prose paragraphs={item.body} className="lg:col-span-7" />
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-eyebrow uppercase text-subtle">Designed for</h2>
          <ul className="mt-6 border-t border-line">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-center gap-4 border-b border-line py-5">
                <Check className="size-4 shrink-0 text-accent" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <NextLink href={`/services/${next.slug}`} label="Next capability" title={next.title} />
    </PageShell>
  );
}

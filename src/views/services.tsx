import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { NextLink } from "@/components/ui/NextLink";
import { ServiceList } from "@/components/ui/ServiceList";
import { Accent } from "@/components/ui/Accent";
import { getContent, getService } from "@/data";
import { fill, getDictionary, localePath, type Locale } from "@/i18n";

type SlugParams = Promise<{ slug: string }>;

export function servicesMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.services;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/services" });
}

export function ServicesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.services;
  return (
    <PageShell eyebrow={t.title} title={<Accent parts={t.heading} />} lead={t.lead}>
      <Container>
        <ServiceList locale={locale} services={getContent(locale).services} headingLevel="h2" />
      </Container>
    </PageShell>
  );
}

export const serviceParams = () => getContent("en").services.map((item) => ({ slug: item.slug }));

export async function serviceMetadata(locale: Locale, params: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const item = getService(locale, slug);
  if (!item) return { title: getDictionary(locale).meta.notFoundTitle };
  return pageMetadata({ locale, title: item.title, description: item.summary, path: `/services/${slug}` });
}

// params are read inside Suspense so the route's App Shell stays URL-independent
// (required for instant navigation with partialPrefetching).
export function ServiceView({ locale, params }: { locale: Locale; params: SlugParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceDetail locale={locale} params={params} />
    </Suspense>
  );
}

async function ServiceDetail({ locale, params }: { locale: Locale; params: SlugParams }) {
  const { slug } = await params;
  const item = getService(locale, slug);
  if (!item) notFound();
  const { services } = getContent(locale);
  const next = services[(services.findIndex((s) => s.slug === item.slug) + 1) % services.length];
  const t = getDictionary(locale).pages.services;

  return (
    <PageShell eyebrow={fill(t.eyebrowDetail, { index: item.index })} title={item.title} lead={item.summary}>
      <Container className="grid gap-16 lg:grid-cols-12">
        <Prose paragraphs={item.body} className="lg:col-span-7" />
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-eyebrow uppercase text-subtle">{t.designedFor}</h2>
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
      <NextLink href={localePath(locale, `/services/${next.slug}`)} label={t.next} title={next.title} />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Accent } from "@/components/ui/Accent";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { RichText } from "@/components/ui/RichText";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPage } from "@/lib/structured-data";
import { getPageCopy } from "@/i18n/pages";
import type { Locale } from "@/i18n";

const PATH = "/faq";

export function faqMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).faq;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: PATH });
}

/**
 * An open list, not an accordion: every answer is visible, deep links always
 * land, and every marker can be seen by whoever fills the facts in.
 */
export function FaqView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).faq;
  const groups = Object.entries(t.groups);
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={PATH} locale={locale} />}
      eyebrow={t.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={<RichText value={t.lead} locale={locale} />}
    >
      <Container className="grid gap-16 lg:grid-cols-12">
        <nav aria-label={t.contents} className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <p className="text-eyebrow uppercase text-subtle">{t.contents}</p>
            <ol className="mt-6 space-y-3 text-sm">
              {groups.map(([key, group]) => (
                <li key={key}>
                  <a href={`#faq-${key}`} className="inline-flex min-h-6 items-center underline decoration-line underline-offset-4 hover:decoration-current">
                    {group.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="lg:col-span-8 lg:col-start-5">
          {groups.map(([key, group]) => (
            <section key={key} id={`faq-${key}`} aria-labelledby={`faq-${key}-title`} className="border-t border-line pb-16 pt-10">
              <h2 id={`faq-${key}-title`} className="font-display text-display-sm">
                {group.title}
              </h2>
              <div className="mt-8 space-y-10">
                {Object.entries(group.items).map(([id, item]) => (
                  <div key={id} id={`faq-${key}-${id}`}>
                    <h3 className="font-display text-xl leading-snug sm:text-2xl">{item.q}</h3>
                    <p className="mt-3 max-w-[42rem] text-lg leading-8 text-subtle text-pretty">
                      <RichText value={item.a} locale={locale} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
      <JsonLd data={faqPage(locale, groups.flatMap(([, group]) => Object.values(group.items)))} path={PATH} locale={locale} />
      <ClosingCTA locale={locale} question />
    </PageShell>
  );
}

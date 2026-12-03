import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Blocks } from "@/components/ui/Blocks";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { RichText } from "@/components/ui/RichText";
import { getPageCopy, type PageCopy } from "@/i18n/pages";
import { getDictionary, type Locale } from "@/i18n";

type Doc = "privacy" | "terms";
const PATHS: Record<Doc, string> = { privacy: "/privacy-policy", terms: "/terms" };
const copy = (doc: Doc, locale: Locale): PageCopy["privacy"] | PageCopy["terms"] => getPageCopy(locale)[doc];

export function legalMetadata(doc: Doc, locale: Locale): Metadata {
  const { meta } = copy(doc, locale);
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: PATHS[doc] });
}

/**
 * Privacy Policy and Terms: numbered sections, each a link target
 * ("privacy-6", "terms-8"). DRAFTS for legal review: see the file comments
 * in src/i18n/dictionaries/en/{privacy,terms}.ts.
 */
export function LegalView({ doc, locale }: { doc: Doc; locale: Locale }) {
  const t = copy(doc, locale);
  const common = getDictionary(locale).common;
  return (
    <PageShell
      notice={<DraftNotice path={PATHS[doc]} locale={locale} legal />}
      eyebrow={t.eyebrow}
      title={t.heading}
      lead={t.lead}
      aside={
        <p className="text-sm text-subtle">
          {common.lastUpdated}: <RichText value={t.updated} locale={locale} />
        </p>
      }
    >
      <Container>
        <ol className="border-t border-line lg:ms-[25%] lg:w-2/3">
          {Object.entries(t.sections).map(([n, section]) => (
            <li key={n} id={`${doc}-${n}`} className="grid gap-4 border-b border-line py-10 sm:grid-cols-[4rem_1fr]">
              <span aria-hidden className="font-display text-accent">
                {n.padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-display-sm">{section.title}</h2>
                <Blocks blocks={section.blocks} locale={locale} heading="h3" className="mt-5 text-base leading-7" />
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-subtle lg:ms-[25%]">
          <RichText value={t.related} locale={locale} />
        </p>
      </Container>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { getDictionary, type Locale } from "@/i18n";

export function privacyMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.privacy;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/privacy-policy" });
}

// SAMPLE STRUCTURE ONLY: must be replaced by a policy written or reviewed by
// qualified counsel before launch, in every language. A real money-transfer
// service has specific legal obligations this text does not address.
export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.privacy;
  return (
    <PageShell
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge locale={locale} /> {t.sampleNote}
        </p>
      }
    >
      <Container>
        <ol className="border-t border-line lg:ms-[25%] lg:w-2/3">
          {t.sections.map((section, i) => (
            <li key={section.title} className="grid gap-4 border-b border-line py-10 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-display text-display-sm">{section.title}</h2>
                <p className="mt-4 max-w-[62ch] leading-7 text-subtle">{section.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </PageShell>
  );
}

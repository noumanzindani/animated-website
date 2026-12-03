import { PageShell } from "@/components/ui/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary, localePath, type Locale } from "@/i18n";

/**
 * 404 content for notFound() (unknown slugs) and for unmatched URLs
 * (global-not-found). Uses PageShell so it has the same <main id="main">
 * landmark the skip link targets.
 */
export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).pages.notFound;
  return (
    <PageShell eyebrow={t.eyebrow} title={t.heading} lead={t.lead}>
      <Container className="flex flex-wrap gap-4">
        <ButtonLink href={localePath(locale, "/")}>{t.home}</ButtonLink>
        <ButtonLink href={localePath(locale, "/contact")} variant="outline">
          {t.contact}
        </ButtonLink>
      </Container>
    </PageShell>
  );
}

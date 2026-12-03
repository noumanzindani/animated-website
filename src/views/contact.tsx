import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Accent } from "@/components/ui/Accent";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT_EMAIL } from "@/lib/constants";
import { getDictionary, type Locale } from "@/i18n";

export function contactMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.contact;
  return pageMetadata({ locale, title: t.title, description: t.description, path: "/contact" });
}

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.pages.contact;
  return (
    <PageShell eyebrow={t.title} title={<Accent parts={t.heading} />} lead={t.lead}>
      <Container className="grid gap-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm locale={locale} t={d.form} />
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="text-eyebrow uppercase text-subtle">{t.email}</h2>
            <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="mt-4 block font-display text-2xl hover:text-accent">
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <h2 className="text-eyebrow uppercase text-subtle">{t.noteTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-subtle">{t.note}</p>
          </div>
        </aside>
      </Container>
    </PageShell>
  );
}

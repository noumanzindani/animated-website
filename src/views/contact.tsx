import type { Metadata } from "next";
import Image from "next/image";
import { getContent } from "@/data";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Accent } from "@/components/ui/Accent";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { RichText } from "@/components/ui/RichText";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { LAUNCH, facts } from "@/data/facts";
import { byLaunch } from "@/lib/rich";
import { visibleTopics } from "@/lib/contact-topics";
import { brevoConfig } from "@/lib/brevo";
import { turnstileSiteKey } from "@/lib/turnstile";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

const PATH = "/contact";

export function contactMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).contact;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: PATH });
}

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = getPageCopy(locale).contact;
  // The phone line is removed only once the owner says there is no phone support.
  const photo = getContent(locale).images.contactPhone;
  const reach = facts.confirm["support.hasPhone"] === false ? t.reach.items : [...t.reach.items, t.reach.phone];
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={PATH} locale={locale} />}
      eyebrow={t.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={byLaunch(t.lead, LAUNCH)}
    >
      <Container className="grid gap-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading id="contact-form-title" size="sm" title={<Accent parts={t.formTitle} />} className="mb-12" />
          <ContactForm locale={locale} t={d.form} topics={visibleTopics()} delivers={brevoConfig() !== null} turnstileKey={turnstileSiteKey()} />
        </div>
        <aside aria-labelledby="contact-reach-title" className="lg:col-span-4 lg:col-start-9">
          {/* The owner's photo is 750px wide: keep it at 24rem or less. */}
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 24rem, 100vw"
            className="mb-10 h-auto w-full max-w-sm rounded-media"
          />
          <h2 id="contact-reach-title" className="font-display text-display-sm">
            <Accent parts={t.reach.title} />
          </h2>
          <dl className="mt-8 space-y-5">
            {reach.map((item) => (
              <div key={item.label}>
                <dt className="text-eyebrow uppercase text-subtle">{item.label}</dt>
                <dd className="mt-2">
                  <RichText value={item.body} locale={locale} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-subtle">
            <RichText value={t.reach.response} locale={locale} />
          </p>
        </aside>
      </Container>
      <div className="mt-section">
        <CopySection id="contact-before" tone="deep" title={t.before.title}>
          <Blocks blocks={t.before.blocks} locale={locale} />
          <AnimatedLink href={localePath(locale, "/faq")} className="mt-8">
            {t.before.link}
          </AnimatedLink>
        </CopySection>
        <CopySection id="contact-complaints" title={t.complaints.title}>
          <Blocks blocks={t.complaints.blocks} locale={locale} />
        </CopySection>
        <CopySection id="contact-company" tone="deep" title={t.company.title} className="mb-section">
          <Blocks blocks={t.company.blocks} locale={locale} />
        </CopySection>
      </div>
    </PageShell>
  );
}

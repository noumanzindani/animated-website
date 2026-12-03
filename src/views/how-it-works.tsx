import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { Accent } from "@/components/ui/Accent";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { JumpLinks } from "@/components/ui/JumpLinks";
import { RichText } from "@/components/ui/RichText";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Section } from "@/components/ui/Section";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Reveal } from "@/components/animations/Reveal";
import { LAUNCH } from "@/data/facts";
import { getContent } from "@/data";
import { byLaunch } from "@/lib/rich";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

const PATH = "/how-it-works";

export function howItWorksMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).howItWorks;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: PATH });
}

export function HowItWorksView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).howItWorks;
  const common = getDictionary(locale).common;
  const steps = byLaunch(t.steps.items, LAUNCH);
  const app = getContent(locale).images.appDashboard;
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={PATH} locale={locale} />}
      eyebrow={t.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={byLaunch(t.lead, LAUNCH)}
      aside={
        <JumpLinks
          label={common.contents}
          items={[
            { id: "how-steps", label: t.steps.title.join(" ") },
            { id: "how-need", label: t.need.title.join(" ") },
            { id: "how-payout", label: t.payout.title.join(" ") },
            { id: "how-track", label: t.tracking.title.join(" ") },
            { id: "how-cancel", label: t.cancel.title.join(" ") },
          ]}
        />
      }
    >
      <Section id="how-steps" aria-labelledby="how-steps-title" className="py-0!">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="how-steps-title" size="md" title={<Accent parts={t.steps.title} />} />
            <Reveal as="ol" stagger className="mt-12 border-t border-line">
              {steps.map((step, i) => (
                <li key={step.title} data-reveal-item className="grid gap-4 border-b border-line py-8 sm:grid-cols-[4rem_1fr]">
                  <span aria-hidden className="font-display text-display-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl">{step.title}</h3>
                    <p className="mt-3 max-w-[38rem] text-lg leading-8 text-subtle text-pretty">
                      <RichText value={step.body} locale={locale} />
                    </p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
          {/* The real app screen (owner's; unconfirmed services and personal details blurred). */}
          <div className="lg:col-span-4 lg:col-start-9">
            <figure className="overflow-hidden rounded-[2rem] bg-navy px-6 pt-10 lg:sticky lg:top-28">
              <StoreBadges locale={locale} className="mb-8 justify-center" />
              <Image
                src={app.src}
                alt={app.alt}
                width={app.width}
                height={app.height}
                sizes="21rem"
                className="mx-auto h-auto w-full max-w-[21rem]"
              />
            </figure>
          </div>
        </Container>
      </Section>

      <CopySection id="how-need" title={t.need.title}>
        <dl className="max-w-[42rem] space-y-5 text-lg leading-8">
          {t.need.items.map((item) => (
            <div key={item.label}>
              <dt className="font-semibold text-foreground">{item.label}</dt>
              <dd className="text-subtle">
                <RichText value={item.body} locale={locale} />
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-10 font-display text-xl">{t.need.nameTitle}</h3>
        <p className="mt-3 max-w-[42rem] text-lg leading-8 text-subtle text-pretty">
          <RichText value={t.need.name} locale={locale} />
        </p>
      </CopySection>

      <CopySection id="how-payout" tone="deep" title={t.payout.title}>
        <Blocks blocks={t.payout.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/where-we-send#send-payout")} className="mt-8">
          {t.payout.link}
        </AnimatedLink>
      </CopySection>

      <CopySection id="how-track" title={t.tracking.title}>
        <Blocks blocks={t.tracking.blocks} locale={locale} />
      </CopySection>

      <CopySection id="how-cancel" tone="deep" title={t.cancel.title}>
        <Blocks blocks={t.cancel.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/terms#terms-8")} className="mt-8">
          {t.cancel.link}
        </AnimatedLink>
      </CopySection>

      <ClosingCTA locale={locale} secondary="faq" />
    </PageShell>
  );
}

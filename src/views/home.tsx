import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { About } from "@/components/sections/About";
import { HomeSteps } from "@/components/sections/HomeSteps";
import { Approach } from "@/components/sections/Approach";
import { QuickAnswers } from "@/components/sections/QuickAnswers";
import { GuidesSlider } from "@/components/sections/GuidesSlider";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { organization } from "@/lib/structured-data";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";

export const homeMetadata = (locale: Locale): Metadata => {
  const { meta } = getPageCopy(locale).home;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: "/" });
};

// Preloader, navigation and footer are rendered by the root layout.
export function HomeView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home;
  return (
    <main id="main" tabIndex={-1} className="outline-none flex-1">
      <JsonLd data={organization()} />
      <Hero locale={locale} />
      <Ticker locale={locale} />
      <Container className="pt-10">
        <DraftNotice path="/" locale={locale} className="mb-0" />
      </Container>
      <About locale={locale} />
      <HomeSteps locale={locale} />
      <CopySection id="home-payout" tone="deep" eyebrow={t.payout.eyebrow} index="03" title={t.payout.title}>
        <Blocks blocks={t.payout.blocks} locale={locale} />
        <div data-reveal-item className="mt-8">
          <AnimatedLink href={localePath(locale, "/where-we-send#send-payout")}>{t.payout.link}</AnimatedLink>
        </div>
      </CopySection>
      <CopySection id="home-cost" eyebrow={t.cost.eyebrow} index="04" title={t.cost.title}>
        <Blocks blocks={t.cost.blocks} locale={locale} />
      </CopySection>
      <Approach locale={locale} />
      <GuidesSlider locale={locale} />
      <QuickAnswers locale={locale} />
      <ClosingCTA locale={locale} secondary="contact" />
    </main>
  );
}

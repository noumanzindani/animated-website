import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { HomeSteps } from "@/components/sections/HomeSteps";
import { Approach } from "@/components/sections/Approach";
import { QuickAnswers } from "@/components/sections/QuickAnswers";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";

export const homeMetadata = (locale: Locale): Metadata => {
  const { meta } = getPageCopy(locale).home;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: "/" });
};

// Organization structured data. Only facts that are confirmed (name, URL,
// logo); no addresses, licences or contact points until they're real.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
};

// Preloader, navigation and footer are rendered by the root layout.
export function HomeView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home;
  return (
    <main id="main" tabIndex={-1} className="outline-none flex-1">
      <script
        type="application/ld+json"
        // Escape "<" so data can never close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero locale={locale} />
      <Container className="pt-10">
        <DraftNotice path="/" locale={locale} className="mb-0" />
      </Container>
      <About locale={locale} />
      <HomeSteps locale={locale} />
      <CopySection id="home-payout" tone="deep" eyebrow={t.payout.eyebrow} index="03" title={t.payout.title}>
        <Blocks blocks={t.payout.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/where-we-send#send-payout")} className="mt-8">
          {t.payout.link}
        </AnimatedLink>
      </CopySection>
      <CopySection id="home-cost" eyebrow={t.cost.eyebrow} index="04" title={t.cost.title}>
        <Blocks blocks={t.cost.blocks} locale={locale} />
      </CopySection>
      <Approach locale={locale} />
      <QuickAnswers locale={locale} />
      <ClosingCTA locale={locale} secondary="contact" />
    </main>
  );
}

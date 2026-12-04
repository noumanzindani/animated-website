import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Accent } from "@/components/ui/Accent";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { JumpLinks } from "@/components/ui/JumpLinks";
import { RichText } from "@/components/ui/RichText";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, faqPage } from "@/lib/structured-data";
import { REGIONS, faqItem, fromBlocks, regionPath, type Region, type RegionKey } from "@/data/regions";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

const region = (key: RegionKey): Region => REGIONS.find((r) => r.key === key)!;

export function regionMetadata(locale: Locale, key: RegionKey): Metadata {
  const { meta } = getPageCopy(locale).regions[key];
  return pageMetadata({ locale, absoluteTitle: meta.title, description: meta.description, path: regionPath(region(key)) });
}

/** /send-money-to-sudan-from-{usa,uk,canada,europe}: one template, four regions. */
export function RegionView({ locale, regionKey }: { locale: Locale; regionKey: RegionKey }) {
  const copy = getPageCopy(locale);
  const r = region(regionKey);
  const t = copy.regions[regionKey];
  const s = copy.regions.shared;
  const { common, nav } = getDictionary(locale);
  const path = regionPath(r);
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={path} locale={locale} />}
      eyebrow={s.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={t.lead}
      aside={
        <JumpLinks
          label={common.contents}
          items={[
            { id: "region-from", label: t.fromTitle.join(" ") },
            { id: "region-steps", label: s.steps.title.join(" ") },
            { id: "region-payout", label: copy.whereWeSend.payout.title.join(" ") },
            { id: "region-cost", label: copy.home.cost.title.join(" ") },
            { id: "region-faq", label: t.faqTitle.join(" ") },
          ]}
        />
      }
    >
      <CopySection id="region-from" title={t.fromTitle} className="pt-0!">
        <Blocks blocks={fromBlocks(r)} locale={locale} />
      </CopySection>
      <CopySection id="region-steps" tone="deep" title={s.steps.title}>
        <Blocks blocks={s.steps.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/how-it-works")} className="mt-8">
          {s.steps.link}
        </AnimatedLink>
      </CopySection>
      <CopySection id="region-payout" title={copy.whereWeSend.payout.title}>
        <Blocks blocks={copy.whereWeSend.payout.blocks} locale={locale} />
      </CopySection>
      <CopySection id="region-cost" tone="deep" title={copy.home.cost.title}>
        <Blocks blocks={copy.home.cost.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/insights/sudanese-pound-exchange-rates")} className="mt-8">
          {s.rateLink}
        </AnimatedLink>
      </CopySection>
      <CopySection id="region-faq" title={t.faqTitle}>
        <div className="border-t border-line">
          {r.faq.map((ref) => {
            const item = faqItem(copy, ref);
            return (
              <div key={ref} className="border-b border-line py-6">
                <h3 className="font-display text-xl">{item.q}</h3>
                <p className="mt-2 max-w-[42rem] text-lg leading-8 text-subtle text-pretty">
                  <RichText value={item.a} locale={locale} />
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-subtle">
          <RichText value={s.faqMore} locale={locale} />
        </p>
      </CopySection>
      <CopySection id="region-others" tone="deep" title={s.others.title}>
        <ul className="space-y-4">
          {REGIONS.filter((o) => o.key !== r.key).map((o) => (
            <li key={o.key}>
              <AnimatedLink href={localePath(locale, regionPath(o))}>{copy.regions[o.key].link}</AnimatedLink>
            </li>
          ))}
        </ul>
      </CopySection>
      <JsonLd data={breadcrumbs(locale, [[nav.whereWeSend, "/where-we-send"], [t.footer, path]])} />
      <JsonLd data={faqPage(locale, r.faq.map((ref) => faqItem(copy, ref)))} path={path} locale={locale} />
      <ClosingCTA locale={locale} secondary="how" />
    </PageShell>
  );
}

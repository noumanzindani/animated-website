import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { PageFigure } from "@/components/ui/PageFigure";
import { getContent } from "@/data";
import { Accent } from "@/components/ui/Accent";
import { Blocks } from "@/components/ui/Blocks";
import { CopySection } from "@/components/ui/CopySection";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { JumpLinks } from "@/components/ui/JumpLinks";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { facts } from "@/data/facts";
import { REGIONS, regionPath } from "@/data/regions";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

const PATH = "/where-we-send";

/** The description names only payout methods confirmed in facts.ts. */
function description(locale: Locale): string {
  const d = getPageCopy(locale).whereWeSend.meta.description;
  const methods = [
    facts.confirm["decision.bankPayout"] && d.bank,
    facts.confirm["decision.mobileAppPayout"] && d.mobileApp,
    facts.confirm["decision.cashPickup"] && d.cashPickup,
  ].filter((m): m is string => !!m);
  const list = methods.length > 1 ? `${methods.slice(0, -1).join(", ")} ${d.or} ${methods.at(-1)}` : methods[0];
  return list ? `${d.lead}: ${list}, ${d.tail}` : `${d.lead}, ${d.tail}`;
}

export function whereWeSendMetadata(locale: Locale): Metadata {
  const { meta } = getPageCopy(locale).whereWeSend;
  return pageMetadata({ locale, absoluteTitle: meta.title, description: description(locale), path: PATH });
}

export function WhereWeSendView({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).whereWeSend;
  const common = getDictionary(locale).common;
  return (
    <PageShell
      className="pb-0!"
      notice={<DraftNotice path={PATH} locale={locale} />}
      eyebrow={t.eyebrow}
      title={<Accent parts={t.heading} />}
      lead={t.lead}
      aside={
        <JumpLinks
          label={common.contents}
          items={[
            { id: "send-from", label: t.from.title.join(" ") },
            { id: "send-payout", label: t.payout.title.join(" ") },
            { id: "send-areas", label: t.areas.title.join(" ") },
            { id: "send-rate", label: t.rate.title.join(" ") },
            { id: "send-outside", label: t.outside.title.join(" ") },
          ]}
        />
      }
    >
      <PageFigure image={getContent(locale).images.sendNileDusk} />
      <CopySection id="send-from" title={t.from.title}>
        <Blocks blocks={t.from.blocks} locale={locale} />
        <ul className="mt-10 space-y-4">
          {REGIONS.map((r) => (
            <li key={r.key}>
              <AnimatedLink href={localePath(locale, regionPath(r))}>{getPageCopy(locale).regions[r.key].link}</AnimatedLink>
            </li>
          ))}
        </ul>
      </CopySection>
      <CopySection id="send-payout" tone="deep" title={t.payout.title}>
        <Blocks blocks={t.payout.blocks} locale={locale} />
      </CopySection>
      <CopySection id="send-areas" title={t.areas.title}>
        <Blocks blocks={t.areas.blocks} locale={locale} />
      </CopySection>
      <CopySection id="send-rate" tone="deep" title={t.rate.title}>
        <Blocks blocks={t.rate.blocks} locale={locale} />
        <AnimatedLink href={localePath(locale, "/insights/sudanese-pound-exchange-rates")} className="mt-8">
          {t.rate.link}
        </AnimatedLink>
      </CopySection>
      <CopySection id="send-outside" title={t.outside.title}>
        <Blocks blocks={t.outside.blocks} locale={locale} />
      </CopySection>
      <ClosingCTA locale={locale} secondary="how" />
    </PageShell>
  );
}

import type { Stat } from "@/types";
import type { Locale } from "@/i18n";
import { SampleBadge } from "./SampleBadge";
import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";

/**
 * Large figures with hairline separators (2 columns up to 1280px, then 4); cells rise in sequence and the
 * figures count up (server HTML always carries the real value). Stats that
 * read as a label rather than a quantity ("24/7") set `count: false`.
 */
export function StatsGrid({ locale, stats }: { locale: Locale; stats: Stat[] }) {
  return (
    <Reveal as="dl" stagger className="grid grid-cols-1 border-t border-line sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          data-reveal-item
          className="flex flex-col justify-between gap-10 border-b border-line py-8 sm:px-6 sm:[&:nth-child(odd)]:ps-0 xl:border-b-0 xl:border-s xl:px-8 xl:first:border-s-0 xl:first:ps-0 xl:[&:nth-child(3)]:ps-8"
        >
          <dt className="flex items-center justify-between gap-3 text-sm text-subtle">
            <span>
              <span className="me-3 font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
              {stat.label}
            </span>
            <SampleBadge locale={locale} show={stat.isSample} />
          </dt>
          <dd className="font-display text-display-lg tabular-nums" data-stat-value={stat.value}>
            {/* Isolated left-to-right so "4.8/5" or "24/7" never reorder inside Arabic text. */}
            <span dir="ltr">
              {stat.prefix}
              {stat.count === false ? stat.value : <CountUp value={stat.value} />}
              <span className="text-accent">{stat.suffix}</span>
            </span>
          </dd>
        </div>
      ))}
    </Reveal>
  );
}

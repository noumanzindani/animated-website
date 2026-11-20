import type { Stat } from "@/types";
import { SampleBadge } from "./SampleBadge";

/** Large figures with hairline separators. Values are pre-formatted for SSR; Phase 6 adds count-up. */
export function StatsGrid({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="flex flex-col justify-between gap-10 border-b border-line py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
        >
          <dt className="flex items-center justify-between gap-3 text-sm text-subtle">
            <span>
              <span className="mr-3 font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
              {stat.label}
            </span>
            <SampleBadge show={stat.isSample} />
          </dt>
          <dd className="font-display text-display-lg font-light tabular-nums" data-stat-value={stat.value}>
            {stat.prefix}
            {stat.value}
            <span className="text-accent">{stat.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

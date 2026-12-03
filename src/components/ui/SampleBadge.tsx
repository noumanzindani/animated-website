import { getDictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Visible marker for illustrative content (stats, quotes, stories).
 * Required by the brief: never present invented facts as real.
 */
export function SampleBadge({ locale, show = true, className }: { locale: Locale; show?: boolean; className?: string }) {
  if (!show) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-subtle",
        className,
      )}
    >
      {getDictionary(locale).common.sample}
    </span>
  );
}

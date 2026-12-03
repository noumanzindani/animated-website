import type { SlotKind } from "@/lib/rich";
import { getDictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Visible marker where a business fact is still missing (see src/data/facts.ts).
 * `data-slot` names the fact, so an owner or a test can find every open one.
 * Any page that renders one is noindex: both read the same resolve() result.
 */
export function SlotBadge({ kind, slotKey, locale, className }: { kind: SlotKind; slotKey: string; locale: Locale; className?: string }) {
  return (
    <span
      data-slot={`${kind}:${slotKey}`}
      className={cn(
        "mx-0.5 inline-flex items-center whitespace-nowrap rounded-full border border-dashed border-subtle px-2.5 py-0.5 align-middle font-sans text-xs font-medium normal-case leading-5 tracking-normal text-foreground",
        className,
      )}
    >
      {getDictionary(locale).common.slots[kind]}
    </span>
  );
}

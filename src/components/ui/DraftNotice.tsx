import { pageStatus } from "@/lib/page-status";
import { getDictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Shown at the top of every page that is still a draft (open facts, legal
 * review or Arabic review). The same check sets noindex, so what readers
 * see and what search engines are told always agree.
 */
export function DraftNotice({
  path,
  locale,
  legal = false,
  className,
}: {
  path: string;
  locale: Locale;
  /** Legal pages carry the stronger "do not publish" wording. */
  legal?: boolean;
  className?: string;
}) {
  if (!pageStatus(path, locale).draft) return null;
  const t = getDictionary(locale).common.draft;
  return (
    <p
      data-draft
      className={cn(
        "mb-10 flex max-w-3xl items-start gap-3 rounded-card border border-dashed border-subtle px-4 py-3 text-sm leading-relaxed text-foreground",
        className,
      )}
    >
      <span className="shrink-0 font-semibold">{t.label}</span>
      <span className="text-subtle">{legal ? t.legal : t.page}</span>
    </p>
  );
}

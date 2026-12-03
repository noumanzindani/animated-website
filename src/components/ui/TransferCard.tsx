import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { getDictionary, type Locale } from "@/i18n";

/** Two of three steps done. */
const DONE = [true, true, false];

/**
 * Illustrative product UI (not a screenshot): one transfer's status.
 * Deliberately shows no fees, rates or timings: those would be factual claims.
 */
export function TransferCard({ locale, className }: { locale: Locale; className?: string }) {
  const t = getDictionary(locale).transferCard;
  const steps = t.steps.map((label, i) => ({ label, done: DONE[i] }));
  return (
    <figure
      aria-label={t.label}
      className={cn(
        "w-72 rounded-[1.75rem] border border-white/10 bg-navy/85 p-6 text-mist shadow-2xl shadow-black/40 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs text-slate-light">
        <span>{t.heading}</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5">{t.badge}</span>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-teal/25 font-display text-teal">
          {t.initial}
        </span>
        <div>
          <p className="text-sm font-medium">{t.to}</p>
          <p className="text-xs text-slate-light">{t.relation}</p>
        </div>
      </div>
      <ol className="mt-6 space-y-3 border-t border-white/10 pt-5">
        {steps.map((step) => (
          <li key={step.label} className="flex items-center gap-3 text-sm">
            <span
              aria-hidden
              className={cn(
                "grid size-5 place-items-center rounded-full border",
                step.done ? "border-teal bg-teal text-navy" : "border-white/25",
              )}
            >
              {step.done && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span className={step.done ? "" : "text-slate-light"}>{step.label}</span>
            <span className="sr-only">{step.done ? t.complete : t.pending}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

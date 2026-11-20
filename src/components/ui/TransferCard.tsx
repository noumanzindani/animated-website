import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Confirmed", done: true },
  { label: "On its way", done: true },
  { label: "Delivered", done: false },
];

/**
 * Illustrative product UI (not a screenshot): one transfer's status.
 * Deliberately shows no fees, rates or timings: those would be factual claims.
 */
export function TransferCard({ className }: { className?: string }) {
  return (
    <figure
      aria-label="Illustration of a transfer in the Fastrans app"
      className={cn(
        "w-72 rounded-[1.75rem] border border-white/10 bg-obsidian/85 p-6 text-ivory shadow-2xl shadow-black/40 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs text-muted-light">
        <span>Transfer</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5">Illustration</span>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-champagne/25 font-display text-champagne-light">
          A
        </span>
        <div>
          <p className="text-sm font-medium">To Amara</p>
          <p className="text-xs text-muted-light">Family</p>
        </div>
      </div>
      <ol className="mt-6 space-y-3 border-t border-white/10 pt-5">
        {steps.map((step) => (
          <li key={step.label} className="flex items-center gap-3 text-sm">
            <span
              aria-hidden
              className={cn(
                "grid size-5 place-items-center rounded-full border",
                step.done ? "border-champagne-light bg-champagne-light text-obsidian" : "border-white/25",
              )}
            >
              {step.done && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span className={step.done ? "" : "text-muted-light"}>{step.label}</span>
            <span className="sr-only">{step.done ? "(complete)" : "(pending)"}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

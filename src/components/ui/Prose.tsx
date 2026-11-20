import { cn } from "@/lib/utils";

/** Long-form body copy: comfortable measure, rhythm, and an initial lead paragraph. */
export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={cn("max-w-[62ch] space-y-6 text-lg leading-8 text-pretty", className)}>
      {paragraphs.map((p, i) => (
        <p key={p} className={i === 0 ? "font-display text-2xl leading-snug sm:text-3xl" : "text-subtle"}>
          {p}
        </p>
      ))}
    </div>
  );
}

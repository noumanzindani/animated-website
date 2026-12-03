import { cn } from "@/lib/utils";

/**
 * "On this page" links. Plain <a href="#id">, so the browser moves keyboard
 * focus with the jump; Lenis (anchors: true) smooths it when active.
 */
export function JumpLinks({ label, items, className }: { label: string; items: { id: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label={label} className={cn("text-sm", className)}>
      <p className="text-eyebrow uppercase text-subtle">{label}</p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="inline-flex min-h-6 items-center underline decoration-line underline-offset-4 hover:decoration-current">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

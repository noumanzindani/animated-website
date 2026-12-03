import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";

/** Large "next item" link closing a detail page. */
export function NextLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <Container className="mt-section">
      <Link href={href} className="group flex items-end justify-between gap-8 border-t border-line pt-10">
        <span>
          <span className="block text-eyebrow uppercase text-subtle">{label}</span>
          <span className="mt-4 block font-display text-display-lg transition-colors duration-(--duration-fast) group-hover:text-accent">
            {title}
          </span>
        </span>
        <ArrowRight
          aria-hidden
          strokeWidth={1}
          className="mb-4 size-10 shrink-0 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:translate-x-2 rtl:-scale-x-100 rtl:group-hover:-translate-x-2 sm:size-16"
        />
      </Link>
    </Container>
  );
}

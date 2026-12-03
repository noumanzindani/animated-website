import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { Reveal } from "@/components/animations/Reveal";

/** Product capabilities as large editorial rows (rows rise in sequence). Used on home and /services. */
export function ServiceList({
  locale,
  services,
  headingLevel: H = "h3",
}: {
  locale: Locale;
  services: Service[];
  headingLevel?: "h2" | "h3";
}) {
  const open = getDictionary(locale).common.cursor.open;
  return (
    <Reveal as="ul" stagger className="border-t border-line">
      {services.map((service) => (
        <li key={service.slug} data-reveal-item data-cursor={open} className="group relative border-b border-line">
          <div className="grid items-baseline gap-4 py-10 transition-[padding] duration-(--duration-base) ease-(--ease-out-expo) md:grid-cols-12 md:gap-8 md:py-14 md:group-hover:ps-4">
            <span className="font-display text-accent md:col-span-1">{service.index}</span>
            <H className="font-display text-display-md md:col-span-4">
              <Link href={localePath(locale, `/services/${service.slug}`)} className="after:absolute after:inset-0">
                {service.title}
              </Link>
            </H>
            <p className="max-w-md text-subtle text-pretty md:col-span-5">{service.summary}</p>
            <ArrowUpRight
              aria-hidden
              className="hidden size-8 justify-self-end text-accent transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 md:col-span-2 md:block"
              strokeWidth={1.25}
            />
          </div>
        </li>
      ))}
    </Reveal>
  );
}

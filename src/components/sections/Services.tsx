import Link from "next/link";
import { TextReveal } from "@/components/animations/TextReveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section id="services" eyebrow="Services">
      <ul className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
        {services.map((service, i) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="group flex items-baseline gap-6 py-8 transition-opacity hover:opacity-60"
            >
              <span className="font-mono text-sm text-zinc-500">{String(i + 1).padStart(2, "0")}</span>
              <TextReveal as="h3" className="flex-1 text-3xl font-medium sm:text-5xl">
                {service.title}
              </TextReveal>
              <span aria-hidden className="transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

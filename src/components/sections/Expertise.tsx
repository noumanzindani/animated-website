import { TextReveal } from "@/components/animations/TextReveal";
import { Section } from "@/components/ui/Section";

// Placeholder figures.
const stats = [
  { value: "10+", label: "Years in business" },
  { value: "150", label: "Projects delivered" },
  { value: "12", label: "Industries served" },
  { value: "40", label: "Team members" },
];

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Expertise">
      <dl className="grid grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t border-black/10 pt-6 dark:border-white/10">
            <dt className="text-sm text-zinc-500">{stat.label}</dt>
            <dd>
              <TextReveal as="span" className="mt-2 block text-5xl font-semibold tracking-tight">
                {stat.value}
              </TextReveal>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

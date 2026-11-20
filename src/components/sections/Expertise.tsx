import { TextReveal } from "@/components/animations/TextReveal";
import { Section } from "@/components/ui/Section";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { stats } from "@/data/company";

// Interim version. Rebuilt as the Statistics section in Phase 3.
export function Expertise() {
  return (
    <Section id="expertise" eyebrow="In numbers">
      <dl className="grid grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t border-line pt-6">
            <dt className="flex items-center gap-2 text-sm text-subtle">
              {stat.label} <SampleBadge show={stat.isSample} />
            </dt>
            <dd>
              <TextReveal as="span" className="mt-2 block font-display text-display-sm">
                {`${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""}`}
              </TextReveal>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceList } from "@/components/ui/ServiceList";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section id="product" tone="dark" aria-labelledby="product-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Product"
            index="03"
            className="lg:col-span-7"
            title={<span id="product-title">Everything money needs to cross a border.</span>}
          />
          <p className="max-w-sm text-subtle text-pretty lg:col-span-4 lg:col-start-9">
            Four capabilities, one quiet interface. Each is designed to show you more and ask less of you.
          </p>
        </div>
        <div className="mt-20">
          <ServiceList services={services} />
        </div>
      </Container>
    </Section>
  );
}

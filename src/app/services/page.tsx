import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { ServiceList } from "@/components/ui/ServiceList";
import { services } from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Product",
  description: "Send, receive, hold and pay across borders with Fastrans. Sample content.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Product"
      title={
        <>
          Everything money needs to <em className="text-accent">cross a border.</em>
        </>
      }
      lead="Four capabilities, one quiet interface. Each is designed to show you more and ask less of you."
    >
      <Container>
        <ServiceList services={services} headingLevel="h2" />
      </Container>
    </PageShell>
  );
}

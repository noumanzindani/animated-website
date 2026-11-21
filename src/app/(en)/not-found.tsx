import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
};

/**
 * 404 for unmatched URLs and notFound() (e.g. unknown slugs). Uses PageShell
 * so it has the same <main id="main"> landmark the skip link targets.
 */
export default function NotFound() {
  return (
    <PageShell
      eyebrow="Error 404"
      title="This page took a different route."
      lead="The address may be mistyped, or the page may have moved. Everything else is right where you left it."
    >
      <Container className="flex flex-wrap gap-4">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact us
        </ButtonLink>
      </Container>
    </PageShell>
  );
}

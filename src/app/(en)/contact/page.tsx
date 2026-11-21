import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Join early access or talk to the Fastrans team. Sample site.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title={
        <>
          Let&rsquo;s <em className="text-accent">talk.</em>
        </>
      }
      lead="Join the early access list, ask about Fastrans for Business, or simply say hello."
    >
      <Container className="grid gap-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="text-eyebrow uppercase text-subtle">Email</h2>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 block font-display text-2xl hover:text-accent">
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <h2 className="text-eyebrow uppercase text-subtle">Please note</h2>
            <p className="mt-4 text-sm leading-relaxed text-subtle">
              This is a sample site. The address above is a placeholder, and the form checks your message without
              sending it.
            </p>
          </div>
        </aside>
      </Container>
    </PageShell>
  );
}

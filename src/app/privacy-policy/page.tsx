import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { SampleBadge } from "@/components/ui/SampleBadge";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Sample privacy policy structure for the Fastrans site. Not a legal document.",
  path: "/privacy-policy",
});

// SAMPLE STRUCTURE ONLY: must be replaced by a policy written or reviewed by
// qualified counsel before launch. A real money-transfer service has specific
// legal obligations this text does not address.
const sections = [
  {
    title: "What this page is",
    body: "This is a sample outline showing the structure a privacy policy would follow on this site. It is not a legal document and makes no commitments on behalf of any company.",
  },
  {
    title: "Information collected",
    body: "A real policy would list each category of information collected, such as contact details submitted through forms, along with the purpose and legal basis for each.",
  },
  {
    title: "How information is used",
    body: "This section would explain how information is used, for example to reply to enquiries, and confirm what it is never used for.",
  },
  {
    title: "Sharing and retention",
    body: "This section would name the types of service providers involved, where data is stored, and how long each category is kept.",
  },
  {
    title: "Your rights",
    body: "This section would describe how to access, correct or delete personal information, and how to contact the responsible team or authority.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lead="A sample outline. The final policy must be written or reviewed by qualified counsel."
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge /> Not a legal document.
        </p>
      }
    >
      <Container>
        <ol className="border-t border-line lg:ml-[25%] lg:w-2/3">
          {sections.map((section, i) => (
            <li key={section.title} className="grid gap-4 border-b border-line py-10 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-display text-display-sm">{section.title}</h2>
                <p className="mt-4 max-w-[62ch] leading-7 text-subtle">{section.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <PageShell title="Contact" intro="Placeholder contact details. A form can go here." />;
}

import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <PageShell title="About" intro="Placeholder copy about the company." />;
}

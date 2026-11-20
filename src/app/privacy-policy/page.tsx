import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return <PageShell title="Privacy Policy" intro="Placeholder privacy policy. Replace with your real policy." />;
}

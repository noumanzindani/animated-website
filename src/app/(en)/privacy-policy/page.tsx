import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("privacy", "en");

export default function Page() {
  return <LegalView doc="privacy" locale="en" />;
}

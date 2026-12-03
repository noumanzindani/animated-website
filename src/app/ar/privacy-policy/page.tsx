import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("privacy", "ar");

export default function Page() {
  return <LegalView doc="privacy" locale="ar" />;
}

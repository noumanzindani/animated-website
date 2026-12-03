import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("terms", "ar");

export default function Page() {
  return <LegalView doc="terms" locale="ar" />;
}

import { PrivacyView, privacyMetadata } from "@/views/privacy";

export const metadata = privacyMetadata("ar");

export default function Page() {
  return <PrivacyView locale="ar" />;
}

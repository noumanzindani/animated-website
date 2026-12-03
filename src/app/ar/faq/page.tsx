import { FaqView, faqMetadata } from "@/views/faq";

export const metadata = faqMetadata("ar");

export default function Page() {
  return <FaqView locale="ar" />;
}

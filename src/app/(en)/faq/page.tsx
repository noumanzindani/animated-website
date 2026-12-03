import { FaqView, faqMetadata } from "@/views/faq";

export const metadata = faqMetadata("en");

export default function Page() {
  return <FaqView locale="en" />;
}

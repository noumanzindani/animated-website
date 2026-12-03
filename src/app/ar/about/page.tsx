import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("ar");

export default function Page() {
  return <AboutView locale="ar" />;
}

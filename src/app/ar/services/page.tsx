import { ServicesView, servicesMetadata } from "@/views/services";

export const metadata = servicesMetadata("ar");

export default function Page() {
  return <ServicesView locale="ar" />;
}

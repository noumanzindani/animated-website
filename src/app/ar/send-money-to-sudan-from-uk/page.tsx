import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("ar", "uk");

export default function Page() {
  return <RegionView locale="ar" regionKey="uk" />;
}

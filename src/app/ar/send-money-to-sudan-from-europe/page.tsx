import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("ar", "europe");

export default function Page() {
  return <RegionView locale="ar" regionKey="europe" />;
}

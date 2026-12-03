import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("ar");

export default function Page() {
  return <HomeView locale="ar" />;
}

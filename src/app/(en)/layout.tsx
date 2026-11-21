import type { Metadata, Viewport } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import "../globals.css";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { HOME_TITLE } from "@/lib/metadata";

// Display: wide geometric sans echoing the Fastrans wordmark. Variable weight.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

// Body: compact neo-grotesk. Variable weight.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Pages without their own metadata (404s) still get a large share card.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#101d36",
};

// English root layout. Arabic has its own under app/ar (see i18n/config.ts).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <SiteDocument locale="en" fontClassName={`${sora.variable} ${interTight.variable}`}>
      {children}
    </SiteDocument>
  );
}

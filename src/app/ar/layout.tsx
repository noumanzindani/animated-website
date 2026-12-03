import type { Metadata, Viewport } from "next";
import { Readex_Pro, Sora } from "next/font/google";
import "../globals.css";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { homeTitle } from "@/lib/metadata";
import { getPageCopy } from "@/i18n/pages";

// Arabic: Readex Pro for all text (Arabic and Latin). Sora only for the
// wordmark, so the logo looks the same in both languages.
const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic", "latin"],
  display: "swap",
});
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: homeTitle("ar"), template: `%s | ${SITE_NAME}` },
  description: getPageCopy("ar").home.meta.description,
  applicationName: SITE_NAME,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#101d36",
};

export default function ArabicRootLayout({ children }: LayoutProps<"/ar">) {
  return (
    <SiteDocument locale="ar" fontClassName={`${readex.variable} ${sora.variable}`}>
      {children}
    </SiteDocument>
  );
}

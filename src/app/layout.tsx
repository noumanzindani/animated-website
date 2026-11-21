import type { Metadata, Viewport } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Cursor } from "@/components/animations/Cursor";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { HOME_TITLE } from "@/lib/metadata";
import { INTRO_SCRIPT } from "@/lib/intro";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: INTRO_SCRIPT may add data-intro to <html> before hydration.
    <html lang="en" className={`${sora.variable} ${interTight.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether the preloader plays (see lib/intro.ts). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="min-h-svh">
        <SkipLink />
        <SmoothScroll />
        <Preloader />
        <Navbar />
        {children}
        <Footer />
        <Cursor />
      </body>
    </html>
  );
}

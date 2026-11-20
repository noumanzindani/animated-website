import type { Metadata, Viewport } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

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
  title: { default: `${SITE_NAME} | ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
};

export const viewport: Viewport = {
  themeColor: "#101d36",
};

// Adds `js` to <html> before first paint so CSS can hide [data-reveal]
// elements that JS will animate in. Without JS they stay visible.
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${interTight.variable} antialiased`}
      suppressHydrationWarning // the inline script adds a class before hydration
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="min-h-svh">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-navy px-5 py-3 text-sm text-mist focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        {/* Fixed-position UI lives outside SmoothScroll, which transforms its content. */}
        <Preloader />
        <Navbar />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

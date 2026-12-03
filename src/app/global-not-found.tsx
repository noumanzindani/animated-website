import type { Metadata } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import "./globals.css";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { NotFoundView } from "@/views/not-found";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = { title: "Page not found | Fastrans" };

// Unmatched URLs in any language. There's no single root layout to render
// inside, so this one renders its own document (English).
export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en" fontClassName={`${sora.variable} ${interTight.variable}`}>
      <NotFoundView locale="en" />
    </SiteDocument>
  );
}

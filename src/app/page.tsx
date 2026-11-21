import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Approach } from "@/components/sections/Approach";
import { Statistics } from "@/components/sections/Statistics";
import { Testimonials } from "@/components/sections/Testimonials";
import { Insights } from "@/components/sections/Insights";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { pageMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

// Organization structured data. Only facts that are confirmed (name, URL,
// logo); no addresses, licences or contact points until they're real.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
};

// Preloader, navigation and footer are rendered by the root layout.
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none flex-1">
      <script
        type="application/ld+json"
        // Escape "<" so data can never close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <BrandIntro />
      <About />
      <Services />
      <Projects />
      <Approach />
      <Statistics />
      <Testimonials />
      <Insights />
      <ContactCTA />
    </main>
  );
}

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

// Preloader, navigation and footer are rendered by the root layout.
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none flex-1">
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

import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Expertise } from "@/components/sections/Expertise";
import { Approach } from "@/components/sections/Approach";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <About />
      <Services />
      <Projects />
      <Expertise />
      <Approach />
      <ContactCTA />
    </main>
  );
}

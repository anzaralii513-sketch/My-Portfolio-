import { Hero }             from "@/components/hero/Hero";
import { About }            from "@/components/about/About";
import { Skills }           from "@/components/skills/Skills";
import { Experience }       from "@/components/experience/Experience";
import { FeaturedProjects } from "@/components/projects/FeaturedProjects";
import { Contact }          from "@/components/contact/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects />
      <Contact />
      {/* Phase 5 — Resume + Blog */}
    </>
  );
}

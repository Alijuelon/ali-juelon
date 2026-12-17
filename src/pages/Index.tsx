import { ReducedMotionProvider } from "@/components/effects/reduced-motion";
import { ScrollChoreographyEngine } from "@/components/effects/scroll-choreography";
import { InfiniteZoom } from "@/components/effects/infinite-zoom";
import { NavBar } from "@/components/nav";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { EducationSection } from "@/components/sections/education";
import { ContactSection } from "@/components/sections/contact";

export default function Index() {
  return (
    <ReducedMotionProvider>
      <ScrollChoreographyEngine />
      <InfiniteZoom />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-lab-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-lab-bg"
      >
        Lewati ke konten utama
      </a>

      <NavBar />

      <main id="main-content" className="min-h-screen bg-lab-bg text-lab-text">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </ReducedMotionProvider>
  );
}

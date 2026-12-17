import { lazy, Suspense } from "react";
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

const LiquidDistortion = lazy(() =>
  import("@/components/effects/liquid-distortion").then((m) => ({
    default: m.LiquidDistortion,
  }))
);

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

      <div className="relative min-h-screen bg-lab-bg text-lab-text">
        <Suspense fallback={<div className="liquid-fallback-bg pointer-events-none fixed inset-0 z-0 opacity-90" />}>
          <LiquidDistortion global />
        </Suspense>
        <div
          aria-hidden="true"
          className="bg-lab-grid pointer-events-none fixed inset-0 z-0 opacity-35"
        />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>
    </ReducedMotionProvider>
  );
}

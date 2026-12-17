import { useRef } from "react";
import { ArrowDownRight, Mail } from "lucide-react";
import { siteContent } from "@/content/site";
import { GravityHeadline } from "@/components/effects/gravity-headline";
import { MagneticType } from "@/components/effects/magnetic-type";
import { LiquidDistortion } from "@/components/effects/liquid-distortion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-lab-hairline pt-16"
    >
      <LiquidDistortion containerRef={sectionRef} />
      <div className="bg-lab-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="rounded-full border border-lab-cyan/40 bg-lab-surface/80 px-3 py-1 text-lab-cyan">
            01 // INSTRUMENTATION PORTFOLIO
          </span>
          <span>BENGKALIS, ID</span>
          <span aria-hidden="true">·</span>
          <span className="text-lab-amber">4 HKI PUBLISHED</span>
        </div>

        <GravityHeadline
          lines={["ALI JUELON", "SINAGA"]}
          as="h1"
          className="text-4xl font-bold tracking-tight text-lab-text sm:text-6xl lg:text-7xl"
        />

        <div className="mt-5 font-mono text-sm text-lab-cyan sm:text-base">
          <MagneticType text={siteContent.person.role} />
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-lab-muted sm:text-lg">
          {siteContent.person.heroSummary}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#proyek"
            className="inline-flex items-center gap-2 rounded-full bg-lab-cyan px-6 py-3 text-sm font-semibold text-lab-bg transition-transform hover:-translate-y-0.5"
          >
            Lihat Proyek
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${siteContent.person.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-lab-hairline bg-lab-surface/80 px-6 py-3 text-sm font-medium text-lab-text transition-colors hover:border-lab-cyan/60 hover:text-lab-cyan"
          >
            <Mail className="h-4 w-4" />
            Hubungi Saya
          </a>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";
import { DitherExplosion } from "@/components/effects/dither-explosion";
import { ExplodedView } from "@/components/effects/exploded-view";
import { BeforeAfterHero } from "@/components/effects/before-after-hero";

export function ProjectsSection() {
  return (
    <section
      id="proyek"
      className="border-b border-lab-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">04</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>PROYEK UTAMA &amp; HAK CIPTA (HKI)</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {siteContent.projects.map((project) => (
            <motion.div
              key={project.id}
              {...SECTION_REVEAL}
              className={project.featuredEffect ? "lg:col-span-2" : ""}
            >
              <SpotlightReveal
                accent={project.category.includes("IoT") ? "cyan" : "amber"}
                className="p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lab-hairline pb-4">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="text-lab-cyan">{project.code}</span>
                    <span className="text-lab-hairline">/</span>
                    <span className="text-lab-muted">{project.category}</span>
                  </div>

                  <DitherExplosion>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-lab-amber/40 bg-lab-bg px-3 py-1 font-mono text-[11px] text-lab-amber">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {project.hki}
                    </span>
                  </DitherExplosion>
                </div>

                <div
                  className={
                    project.featuredEffect
                      ? "mt-5 grid gap-6 lg:grid-cols-12 lg:items-center"
                      : "mt-5"
                  }
                >
                  <div className={project.featuredEffect ? "lg:col-span-5" : ""}>
                    <h3 className="text-xl font-semibold text-lab-text">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                      {project.summary}
                    </p>
                    <p className="mt-3 border-l-2 border-lab-cyan pl-3 font-mono text-xs text-lab-text">
                      {project.impact}
                    </p>

                    <div className="mt-4 overflow-hidden rounded-lg border border-lab-hairline bg-lab-bg">
                      <img
                        src={project.image}
                        alt={`Tampilan proyek ${project.title}`}
                        loading="lazy"
                        className="aspect-video w-full object-cover object-top"
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <DitherExplosion key={tech}>
                          <span className="rounded-md border border-lab-hairline bg-lab-bg px-2.5 py-1 font-mono text-[11px] text-lab-muted hover:text-lab-cyan">
                            {tech}
                          </span>
                        </DitherExplosion>
                      ))}
                    </div>
                  </div>

                  {project.featuredEffect === "explodedView" && (
                    <div className="lg:col-span-7">
                      <ExplodedView />
                    </div>
                  )}

                  {project.featuredEffect === "beforeAfterHero" && (
                    <div className="lg:col-span-7">
                      <BeforeAfterHero />
                    </div>
                  )}
                </div>
              </SpotlightReveal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

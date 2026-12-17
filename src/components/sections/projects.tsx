import { lazy, Suspense, useState } from "react";
import { motion } from "motion/react";
import { Box, ImageIcon, ShieldCheck } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";
import { DitherExplosion } from "@/components/effects/dither-explosion";
import { BeforeAfterHero } from "@/components/effects/before-after-hero";
import { cn } from "@/lib/utils";

const ExplodedView = lazy(() =>
  import("@/components/effects/exploded-view").then((m) => ({
    default: m.ExplodedView,
  }))
);

function HydrofarmMedia({ image, title }: { image: string; title: string }) {
  const [mode, setMode] = useState<"3d" | "photo">("photo");

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-lab-muted">
          VISUALISASI SISTEM
        </span>
        <div className="inline-flex rounded-lg border border-lab-hairline bg-lab-bg p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode("3d")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
              mode === "3d"
                ? "bg-lab-surface text-lab-cyan"
                : "text-lab-muted hover:text-lab-text"
            )}
          >
            <Box className="h-3 w-3" />
            3D Arsitektur
          </button>
          <button
            type="button"
            onClick={() => setMode("photo")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
              mode === "photo"
                ? "bg-lab-surface text-lab-cyan"
                : "text-lab-muted hover:text-lab-text"
            )}
          >
            <ImageIcon className="h-3 w-3" />
            Preview App
          </button>
        </div>
      </div>

      {mode === "3d" ? (
        <Suspense
          fallback={
            <div className="flex h-72 items-center justify-center rounded-xl border border-lab-hairline bg-lab-bg font-mono text-xs text-lab-muted sm:h-80">
              MEMUAT 3D ARSITEKTUR...
            </div>
          }
        >
          <ExplodedView className="h-72 sm:h-80" />
        </Suspense>
      ) : (
        <div className="overflow-hidden rounded-xl border border-lab-hairline bg-[#080B0D]">
          <img
            src={image}
            alt={`Tampilan proyek ${title}`}
            loading="lazy"
            className="h-72 w-full object-contain sm:h-80"
          />
        </div>
      )}
    </div>
  );
}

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
          {siteContent.projects.map((project) => {
            const isFeatured = Boolean(project.featuredEffect);

            return (
              <motion.div
                key={project.id}
                {...SECTION_REVEAL}
                className={isFeatured ? "lg:col-span-2" : ""}
              >
                <SpotlightReveal
                  accent={project.category.includes("IoT") ? "cyan" : "amber"}
                  className="flex h-full flex-col p-6"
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

                  {isFeatured ? (
                    <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-5">
                        <h3 className="text-xl font-semibold text-lab-text sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                          {project.summary}
                        </p>
                        <p className="mt-4 border-l-2 border-lab-cyan pl-3 font-mono text-xs text-lab-text">
                          {project.impact}
                        </p>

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

                      <div className="lg:col-span-7">
                        {project.featuredEffect === "explodedView" && (
                          <HydrofarmMedia
                            image={project.image}
                            title={project.title}
                          />
                        )}
                        {project.featuredEffect === "beforeAfterHero" && (
                          <BeforeAfterHero />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex flex-1 flex-col justify-between gap-5">
                      <div>
                        <div className="overflow-hidden rounded-xl border border-lab-hairline bg-[#0B0D10]">
                          <img
                            src={project.image}
                            alt={`Tampilan proyek ${project.title}`}
                            loading="lazy"
                            className="aspect-[16/9] w-full object-contain"
                          />
                        </div>

                        <h3 className="mt-5 text-xl font-semibold text-lab-text">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-lab-muted">
                          {project.summary}
                        </p>
                        <p className="mt-3 border-l-2 border-lab-cyan pl-3 font-mono text-xs text-lab-text">
                          {project.impact}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.stack.map((tech) => (
                          <DitherExplosion key={tech}>
                            <span className="rounded-md border border-lab-hairline bg-lab-bg px-2.5 py-1 font-mono text-[11px] text-lab-muted hover:text-lab-cyan">
                              {tech}
                            </span>
                          </DitherExplosion>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightReveal>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

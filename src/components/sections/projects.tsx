import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";
import { DitherExplosion } from "@/components/effects/dither-explosion";
import { BeforeAfterHero } from "@/components/effects/before-after-hero";

function HydrofarmShowcase({ image, title }: { image: string; title: string }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-lab-cyan/30 bg-[#0B1216] shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-lab-cyan/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 80% 15%, rgba(34,211,238,0.16), transparent 55%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-lab-hairline bg-lab-bg/75 px-3.5 py-2 font-mono text-[10px] tracking-wider text-lab-muted">
        <span className="text-lab-cyan">HYDROFARM_IOT // FIELD_TELEMETRY</span>
        <span>ESP8266 · REALTIME</span>
      </div>
      <div className="relative z-10 overflow-hidden p-2 sm:p-3">
        <img
          src={image}
          alt={`Tampilan proyek ${title}`}
          loading="lazy"
          className="aspect-[16/9] w-full rounded-lg object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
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
                          <HydrofarmShowcase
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

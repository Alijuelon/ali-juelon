import { motion } from "motion/react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { ParticlePortrait } from "@/components/effects/particle-portrait";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-b border-lab-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">02</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>TENTANG &amp; METRIK SISTEM</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div {...SECTION_REVEAL} className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-lab-text sm:text-3xl">
              Menjembatani arsitektur server backend dengan perangkat keras IoT di lapangan.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-lab-muted">
              {siteContent.person.aboutSummary}
            </p>

            {/* 4 Stat Blocks */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {siteContent.stats.map((stat) => (
                <SpotlightReveal
                  key={stat.label}
                  accent={stat.accent}
                  className="p-5"
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={
                        stat.accent === "amber"
                          ? "font-mono text-3xl font-bold text-lab-amber sm:text-4xl"
                          : "font-mono text-3xl font-bold text-lab-cyan sm:text-4xl"
                      }
                    >
                      {stat.value}
                    </span>
                    <span className="font-mono text-xs text-lab-muted">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs tracking-wide text-lab-text">
                    {stat.label}
                  </p>
                </SpotlightReveal>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...SECTION_REVEAL}
            className="mx-auto w-full max-w-sm lg:col-span-5"
          >
            <ParticlePortrait />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

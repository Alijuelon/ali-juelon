import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";
import { DitherExplosion } from "@/components/effects/dither-explosion";

export function ExperienceSection() {
  return (
    <section
      id="pengalaman"
      className="border-b border-lab-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">03</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>PENGALAMAN KERJA</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {siteContent.experiences.map((exp, idx) => (
            <motion.div key={exp.id} {...SECTION_REVEAL}>
              <SpotlightReveal
                accent={idx === 0 ? "cyan" : "amber"}
                className="h-full p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-lab-hairline pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-lab-cyan">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.period}</span>
                  </div>
                  <span className="font-mono text-[11px] text-lab-muted">
                    {exp.location}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-lab-text">
                  {exp.company}
                </h3>
                <p className="mt-1 font-mono text-xs text-lab-amber">
                  {exp.role}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-lab-muted">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-cyan" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <DitherExplosion key={tag}>
                      <span className="rounded-md border border-lab-hairline bg-lab-bg px-2.5 py-1 font-mono text-[11px] text-lab-text">
                        {tag}
                      </span>
                    </DitherExplosion>
                  ))}
                </div>
              </SpotlightReveal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

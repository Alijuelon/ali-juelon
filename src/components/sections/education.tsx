import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";

export function EducationSection() {
  const { education } = siteContent;

  return (
    <section
      id="pendidikan"
      className="border-b border-lab-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">06</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>PENDIDIKAN</span>
        </div>

        <motion.div {...SECTION_REVEAL}>
          <SpotlightReveal accent="amber" className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-lab-cyan">
                  <GraduationCap className="h-4 w-4" />
                  <span>{education.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{education.location}</span>
                </div>
                <h3 className="text-xl font-semibold text-lab-text sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="font-mono text-sm text-lab-muted">
                  {education.degree}
                </p>
              </div>

              <div className="rounded-xl border border-lab-amber/40 bg-lab-bg px-6 py-4 text-left sm:text-right">
                <span className="font-mono text-[11px] tracking-wider text-lab-muted">
                  INDEKS PRESTASI KUMULATIF
                </span>
                <div className="mt-1 flex items-baseline gap-1.5 sm:justify-end">
                  <span className="font-mono text-3xl font-bold text-lab-amber">
                    {education.gpa}
                  </span>
                  <span className="font-mono text-sm text-lab-muted">
                    / {education.gpaScale}
                  </span>
                </div>
              </div>
            </div>
          </SpotlightReveal>
        </motion.div>
      </div>
    </section>
  );
}

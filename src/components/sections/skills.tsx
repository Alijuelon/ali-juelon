import { motion } from "motion/react";
import { Award } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";
import { MagneticType } from "@/components/effects/magnetic-type";

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      className="border-b border-lab-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">05</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>KEAHLIAN &amp; SERTIFIKASI</span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {siteContent.skillGroups.map((group) => (
            <motion.div key={group.id} {...SECTION_REVEAL}>
              <SpotlightReveal className="h-full p-6">
                <span className="font-mono text-[11px] text-lab-cyan">
                  {group.code}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-lab-text">
                  {group.label}
                </h3>

                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b border-lab-hairline/60 pb-2 font-mono text-xs text-lab-muted last:border-none"
                    >
                      <MagneticType text={item} className="text-lab-text" />
                      <span className="text-[10px] text-lab-cyan">READY</span>
                    </li>
                  ))}
                </ul>
              </SpotlightReveal>
            </motion.div>
          ))}
        </div>

        {/* Official Certification */}
        <motion.div {...SECTION_REVEAL} className="mt-6">
          <SpotlightReveal accent="amber" className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-lab-amber/40 bg-lab-bg text-lab-amber">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-lab-amber">
                    SERTIFIKASI RESMI // {siteContent.certification.year}
                  </p>
                  <h3 className="text-base font-semibold text-lab-text">
                    {siteContent.certification.title} — {siteContent.certification.issuer}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-lab-hairline bg-lab-bg px-3 py-1 font-mono text-xs text-lab-muted">
                {siteContent.certification.badge}
              </span>
            </div>
          </SpotlightReveal>
        </motion.div>
      </div>
    </section>
  );
}

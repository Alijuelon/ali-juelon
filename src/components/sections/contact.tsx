import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/content/site";
import { SECTION_REVEAL } from "@/lib/motion";
import { GravityHeadline } from "@/components/effects/gravity-headline";
import { SpotlightReveal } from "@/components/effects/spotlight-reveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontak" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs text-lab-muted">
          <span className="text-lab-cyan">07</span>
          <span className="h-px w-8 bg-lab-hairline" />
          <span>KONTAK &amp; KOLABORASI</span>
        </div>

        <motion.div {...SECTION_REVEAL}>
          <GravityHeadline
            lines={["MARI BANGUN SISTEM", "BERSAMA."]}
            as="h2"
            className="text-3xl font-bold tracking-tight text-lab-text sm:text-5xl"
          />
          <p className="mt-4 max-w-xl text-base text-lab-muted">
            Terbuka untuk posisi Backend Developer, proyek IoT, integrasi REST API, serta diskusi teknis untuk rekruter maupun klien.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {/* Email with One-Click Copy */}
            <SpotlightReveal accent="cyan" className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-lab-cyan">
                  EMAIL
                </span>
                <Mail className="h-4 w-4 text-lab-cyan" />
              </div>
              <a
                href={`mailto:${siteContent.person.email}`}
                className="mt-3 block truncate font-mono text-sm text-lab-text hover:text-lab-cyan"
              >
                {siteContent.person.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-lab-hairline bg-lab-bg px-3 py-1.5 font-mono text-xs text-lab-text transition-colors hover:border-lab-cyan/60 hover:text-lab-cyan"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-lab-cyan" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </SpotlightReveal>

            {/* Phone */}
            <SpotlightReveal accent="amber" className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-lab-amber">
                  TELEPON / WHATSAPP
                </span>
                <Phone className="h-4 w-4 text-lab-amber" />
              </div>
              <a
                href={siteContent.person.phoneHref}
                className="mt-3 block font-mono text-sm text-lab-text hover:text-lab-amber"
              >
                {siteContent.person.phone}
              </a>
              <p className="mt-4 font-mono text-[11px] text-lab-muted">
                Klik untuk panggilan langsung
              </p>
            </SpotlightReveal>

            {/* Location */}
            <SpotlightReveal accent="cyan" className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-lab-cyan">
                  LOKASI
                </span>
                <MapPin className="h-4 w-4 text-lab-cyan" />
              </div>
              <p className="mt-3 font-mono text-sm text-lab-text">
                {siteContent.person.location}, Riau
              </p>
              <p className="mt-4 font-mono text-[11px] text-lab-muted">
                Siap kerja remote / on-site
              </p>
            </SpotlightReveal>
          </div>
        </motion.div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-lab-hairline pt-6 font-mono text-xs text-lab-muted">
          <span>© 2026 {siteContent.person.shortName}</span>
          <span>LABORATORY INSTRUMENTATION EDITION // v1.0</span>
        </footer>
      </div>
    </section>
  );
}

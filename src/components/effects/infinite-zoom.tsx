// Narrative: Transisi dari preloader ke hero terasa seperti masuk ke dalam instrumen laboratorium sistem.
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { features, siteContent } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";

interface InfiniteZoomProps {
  onComplete?: () => void;
}

export function InfiniteZoom({ onComplete }: InfiniteZoomProps) {
  const { reducedMotion } = useMotionCapability();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = !features.infiniteZoom || reducedMotion ? 450 : 2500;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-lab-bg"
        >
          {!features.infiniteZoom || reducedMotion ? (
            <div className="text-center">
              <p className="font-mono text-xs tracking-[0.25em] text-lab-cyan">
                LOADING INSTRUMENTATION
              </p>
              <p className="mt-2 font-display text-lg font-semibold tracking-wider text-lab-text">
                {siteContent.person.name}
              </p>
            </div>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center">
              {/* Layer 1: Zooming Grid */}
              <motion.div
                initial={{ scale: 0.72, opacity: 0.15 }}
                animate={{ scale: 1.55, opacity: 0.65 }}
                transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-lab-grid absolute inset-0"
              />
              {/* Layer 2: Reticle Rings */}
              <motion.div
                initial={{ scale: 0.45, opacity: 0 }}
                animate={{ scale: 1.75, opacity: [0, 0.75, 0.4, 0] }}
                transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-64 w-64 rounded-full border border-lab-cyan/45"
              />
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1.35, opacity: [0, 0.5, 0.25, 0] }}
                transition={{ duration: 2.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-44 w-44 rounded-full border border-lab-amber/40"
              />
              {/* Layer 3: Telemetry Label & Name */}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1.06, opacity: [0, 1, 1, 1, 0] }}
                transition={{ duration: 2.35, times: [0, 0.18, 0.55, 0.85, 1] }}
                className="relative z-10 text-center"
              >
                <span className="inline-block rounded-full border border-lab-cyan/40 bg-lab-surface/90 px-3.5 py-1 font-mono text-[11px] tracking-[0.22em] text-lab-cyan">
                  INIT // INSTRUMENTATION LAB
                </span>
                <p className="mt-4 font-display text-2xl font-bold tracking-[0.14em] text-lab-text sm:text-3xl">
                  {siteContent.person.name}
                </p>
                <p className="mt-2 font-mono text-xs text-lab-muted">
                  BACKEND · IOT TELEMETRY · AI/ML
                </p>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

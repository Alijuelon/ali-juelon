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
    const duration = !features.infiniteZoom || reducedMotion ? 380 : 1250;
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
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-lab-bg"
        >
          {!features.infiniteZoom || reducedMotion ? (
            <div className="text-center">
              <p className="font-mono text-xs tracking-[0.25em] text-lab-cyan">
                LOADING INSTRUMENTATION
              </p>
              <p className="mt-2 text-lg font-semibold tracking-wider text-lab-text">
                {siteContent.person.name}
              </p>
            </div>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center">
              {/* Layer 1: Zooming Grid */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0.15 }}
                animate={{ scale: 1.5, opacity: 0.6 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-lab-grid absolute inset-0"
              />
              {/* Layer 2: Reticle Ring */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.65, opacity: [0, 0.7, 0] }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-64 w-64 rounded-full border border-lab-cyan/40"
              />
              {/* Layer 3: Telemetry Label & Name */}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1.08, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.15, times: [0, 0.25, 0.75, 1] }}
                className="relative z-10 text-center"
              >
                <span className="inline-block rounded border border-lab-cyan/40 bg-lab-surface/90 px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-lab-cyan">
                  INIT // INSTRUMENTATION LAB
                </span>
                <p className="mt-3 text-xl font-semibold tracking-[0.16em] text-lab-text sm:text-2xl">
                  {siteContent.person.name}
                </p>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

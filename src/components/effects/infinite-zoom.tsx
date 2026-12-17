// Narrative: Transisi dari preloader ke hero terasa seperti masuk ke dalam instrumen laboratorium sistem.
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { features, siteContent } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";

interface InfiniteZoomProps {
  onComplete?: () => void;
}

export function InfiniteZoom({ onComplete }: InfiniteZoomProps) {
  const { reducedMotion } = useMotionCapability();
  const [visible, setVisible] = useState(true);
  const completedRef = useRef(false);

  useEffect(() => {
    if (completedRef.current) return;
    const duration = !features.infiniteZoom || reducedMotion ? 450 : 3000;
    const timer = window.setTimeout(() => {
      completedRef.current = true;
      setVisible(false);
      onComplete?.();
    }, duration);
    return () => window.clearTimeout(timer);
    // Intentionally run once on mount so splash never replays twice
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
                transition={{ duration: 2.85, ease: [0.22, 1, 0.36, 1] }}
                className="bg-lab-grid absolute inset-0"
              />

              {/* Layer 2: Ambient Radial Light Halo */}
              <motion.div
                initial={{ scale: 0.55, opacity: 0 }}
                animate={{ scale: [0.55, 1.15, 1.35], opacity: [0, 0.85, 0.25] }}
                transition={{ duration: 2.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-[420px] w-[420px] rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(245,158,11,0.12) 45%, transparent 72%)",
                }}
              />

              {/* Layer 3: Sweeping Light Beam */}
              <motion.div
                initial={{ x: "-60%", opacity: 0 }}
                animate={{ x: "60%", opacity: [0, 0.7, 0] }}
                transition={{ duration: 2.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 w-1/3 -skew-x-12 blur-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(34,211,238,0.22), transparent)",
                }}
              />

              {/* Layer 4: Reticle Rings with Glow */}
              <motion.div
                initial={{ scale: 0.45, opacity: 0 }}
                animate={{ scale: 1.75, opacity: [0, 0.8, 0.4, 0] }}
                transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-64 w-64 rounded-full border border-lab-cyan/50 shadow-[0_0_40px_rgba(34,211,238,0.28)]"
              />
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1.35, opacity: [0, 0.55, 0.25, 0] }}
                transition={{ duration: 2.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-44 w-44 rounded-full border border-lab-amber/45 shadow-[0_0_30px_rgba(245,158,11,0.2)]"
              />

              {/* Layer 5: Telemetry Label & Name */}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1.06, opacity: [0, 1, 1, 1, 0] }}
                transition={{ duration: 2.85, times: [0, 0.15, 0.55, 0.85, 1] }}
                className="relative z-10 text-center"
              >
                <span className="inline-block rounded-full border border-lab-cyan/50 bg-lab-surface/90 px-3.5 py-1 font-mono text-[11px] tracking-[0.22em] text-lab-cyan shadow-[0_0_24px_rgba(34,211,238,0.25)]">
                  INIT // INSTRUMENTATION LAB
                </span>
                <p className="mt-4 font-display text-2xl font-bold tracking-[0.14em] text-lab-text drop-shadow-[0_0_24px_rgba(34,211,238,0.35)] sm:text-3xl">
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

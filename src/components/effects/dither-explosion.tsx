// Narrative: Badge HKI dan tag teknologi memecah menjadi pola dither Bayer saat disentuh seperti paket data yang terurai.
import React, { useState } from "react";
import { motion } from "motion/react";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

// Global single-active-instance coordinator
let activeDitherSetter: ((active: boolean) => void) | null = null;

interface DitherExplosionProps {
  children: React.ReactNode;
  className?: string;
}

const BAYER_CELLS = [
  { x: -12, y: -10, delay: 0 },
  { x: 0, y: -14, delay: 0.02 },
  { x: 12, y: -10, delay: 0.04 },
  { x: -16, y: 2, delay: 0.03 },
  { x: 16, y: 2, delay: 0.05 },
  { x: -10, y: 12, delay: 0.04 },
  { x: 2, y: 14, delay: 0.02 },
  { x: 12, y: 12, delay: 0.06 },
];

export function DitherExplosion({ children, className }: DitherExplosionProps) {
  const { reducedMotion } = useMotionCapability();
  const [exploding, setExploding] = useState(false);

  const enabled = features.ditherExplosion && !reducedMotion;

  const trigger = () => {
    if (!enabled) return;
    if (activeDitherSetter && activeDitherSetter !== setExploding) {
      activeDitherSetter(false);
    }
    activeDitherSetter = setExploding;
    setExploding(true);
    window.setTimeout(() => {
      setExploding(false);
      if (activeDitherSetter === setExploding) {
        activeDitherSetter = null;
      }
    }, 480);
  };

  return (
    <span
      onMouseEnter={trigger}
      onClick={trigger}
      className={cn(
        "relative inline-flex items-center transition-transform duration-200",
        !enabled && "hover:scale-105 hover:text-lab-cyan",
        className
      )}
    >
      {enabled && exploding && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
        >
          {BAYER_CELLS.map((cell, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 0.95, scale: 1 }}
              animate={{
                x: cell.x * 1.4,
                y: cell.y * 1.4,
                opacity: 0,
                scale: 0.3,
              }}
              transition={{ duration: 0.42, delay: cell.delay, ease: "easeOut" }}
              className="absolute h-1.5 w-1.5 rounded-[1px]"
              style={{
                backgroundColor: i % 2 === 0 ? "var(--accent-cyan)" : "var(--accent-amber)",
              }}
            />
          ))}
        </span>
      )}
      <motion.span
        animate={enabled && exploding ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 inline-flex items-center"
      >
        {children}
      </motion.span>
    </span>
  );
}

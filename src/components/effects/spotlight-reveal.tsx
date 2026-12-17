// Narrative: Sorotan radial mengikuti kursor pada kartu sistem untuk memberi kesan eksplorasi panel instrumen.
import React, { useRef, useState } from "react";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

interface SpotlightRevealProps {
  children: React.ReactNode;
  className?: string;
  accent?: "cyan" | "amber";
}

export function SpotlightReveal({
  children,
  className,
  accent = "cyan",
}: SpotlightRevealProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isCoarsePointer } = useMotionCapability();
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const enabled = features.spotlightReveal && !reducedMotion && !isCoarsePointer;
  const glowColor =
    accent === "amber" ? "rgba(245, 158, 11, 0.14)" : "rgba(34, 211, 238, 0.14)";
  const borderGlow =
    accent === "amber" ? "rgba(245, 158, 11, 0.35)" : "rgba(34, 211, 238, 0.35)";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-xl border border-lab-hairline bg-lab-surface transition-colors duration-200 hover:border-lab-cyan/40",
        className
      )}
    >
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 70%)`,
          }}
        />
      )}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            boxShadow: `inset 0 0 0 1px ${borderGlow}`,
            maskImage: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, black, transparent 75%)`,
            WebkitMaskImage: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, black, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

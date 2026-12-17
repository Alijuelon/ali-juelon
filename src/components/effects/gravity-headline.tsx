// Narrative: Nama pemilik jatuh dengan fisika gravitasi dan memantul di baseline sebagai pernyataan pembuka yang berkarakter.
import { useState } from "react";
import { motion } from "motion/react";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

interface GravityHeadlineProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
}

export function GravityHeadline({
  lines,
  className,
  as = "h1",
}: GravityHeadlineProps) {
  const { reducedMotion } = useMotionCapability();
  const [pulseKey, setPulseKey] = useState(0);
  const enabled = features.gravityHeadline && !reducedMotion;

  const Tag = as;

  const triggerDrop = () => {
    if (!enabled) return;
    setPulseKey((k) => k + 1);
  };

  if (!enabled) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  let charIndex = 0;

  return (
    <Tag
      className={cn("select-text cursor-default", className)}
      onClick={triggerDrop}
      title="Klik untuk menjatuhkan ulang tipografi"
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block overflow-visible">
          {line.split("").map((char) => {
            const idx = charIndex++;
            if (char === " ") {
              return (
                <span key={`space-${idx}`} className="inline-block w-[0.28em]">
                  &nbsp;
                </span>
              );
            }
            return (
              <motion.span
                key={`${pulseKey}-${idx}`}
                initial={{ y: -38, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ y: -8, color: "var(--accent-cyan)" }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                  mass: 0.85,
                  delay: Math.min(idx * 0.024, 0.55),
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

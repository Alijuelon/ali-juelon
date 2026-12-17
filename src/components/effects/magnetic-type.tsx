// Narrative: Subjudul role merespons kursor secara magnetis layaknya medan sensor yang aktif saat disentuh pointer.
import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

interface MagneticCharProps {
  char: string;
  mouseX: number | null;
  mouseY: number | null;
  enabled: boolean;
}

function MagneticChar({ char, mouseX, mouseY, enabled }: MagneticCharProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (!enabled || mouseX === null || mouseY === null || !ref.current) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = mouseX - cx;
    const dy = mouseY - cy;
    const dist = Math.hypot(dx, dy);
    const radius = 120;

    if (dist < radius && dist > 0) {
      const pull = (1 - dist / radius) * 7;
      rawX.set((dx / dist) * pull);
      rawY.set((dy / dist) * pull);
    } else {
      rawX.set(0);
      rawY.set(0);
    }
  }, [mouseX, mouseY, enabled, rawX, rawY]);

  if (char === " ") {
    return <span className="inline-block w-[0.32em]">&nbsp;</span>;
  }

  return (
    <motion.span
      ref={ref}
      style={enabled ? { x, y } : undefined}
      className="inline-block will-change-transform"
    >
      {char}
    </motion.span>
  );
}

interface MagneticTypeProps {
  text: string;
  className?: string;
}

export function MagneticType({ text, className }: MagneticTypeProps) {
  const { reducedMotion, isCoarsePointer } = useMotionCapability();
  const [mouse, setMouse] = React.useState<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });

  const enabled = features.magneticType && !reducedMotion && !isCoarsePointer;

  if (!enabled) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={cn("inline-flex flex-wrap items-center", className)}
      onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setMouse({ x: null, y: null })}
      aria-label={text}
    >
      {text.split("").map((char, idx) => (
        <MagneticChar
          key={`${idx}-${char}`}
          char={char}
          mouseX={mouse.x}
          mouseY={mouse.y}
          enabled={enabled}
        />
      ))}
    </span>
  );
}

// Narrative: Foto portrait Ali berubah menjadi medan partikel interaktif yang merespons kursor seperti sensor visual.
import React, { useEffect, useRef, useState } from "react";
import { features, siteContent } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

interface ParticlePortraitProps {
  className?: string;
}

export function ParticlePortrait({ className }: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion, isMobile, isCoarsePointer } = useMotionCapability();
  const [imgError, setImgError] = useState(false);

  const useParticles =
    features.particlePortrait && !reducedMotion && !isMobile && !isCoarsePointer;

  useEffect(() => {
    if (!useParticles || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 360;
    const height = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Build procedural silhouette / instrumentation grid if image missing, or sample portrait
    const particles: Particle[] = [];
    const buildProceduralParticles = () => {
      particles.length = 0;
      const step = 6; // keeps count ~4200 (< 12,000 cap)
      for (let y = 24; y < height - 24; y += step) {
        for (let x = 24; x < width - 24; x += step) {
          const dx = (x - width / 2) / 95;
          const dyHead = (y - 135) / 68;
          const dyTorso = (y - 310) / 115;
          const inHead = dx * dx + dyHead * dyHead < 1;
          const inTorso = (dx / 1.45) * (dx / 1.45) + dyTorso * dyTorso < 1 && y > 205;
          if (inHead || inTorso) {
            const edge = Math.abs(dx) > 0.72 || y < 100;
            particles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              color: edge ? "#22D3EE" : "#E6E8EB",
            });
          }
        }
      }
    };

    buildProceduralParticles();

    // Try sampling actual portrait if user placed public/images/portrait.jpg
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = siteContent.person.portraitUrl;
    img.onload = () => {
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, width, height);
      const data = octx.getImageData(0, 0, width, height).data;
      particles.length = 0;
      const step = 6;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const isRedBackdrop = r > 175 && g < 95 && b < 85;
          if (a > 80 && lum > 28 && !isRedBackdrop) {
            particles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              color: `rgb(${r},${g},${b})`,
            });
          }
        }
      }
    };

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * width;
      mouse.y = ((e.clientY - rect.top) / rect.height) * height;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    let rafId = 0;
    let paused = document.hidden;
    let inView = true;
    const onVis = () => {
      paused = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (paused || !inView) return;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 64 && dist > 0) {
          const force = (1 - dist / 64) * 5.2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        // Spring back to origin
        p.vx += (p.ox - p.x) * 0.08;
        p.vy += (p.oy - p.y) * 0.08;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 2.2, 2.2);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [useParticles]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-lab-hairline bg-lab-surface",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-lab-hairline px-3 py-2 font-mono text-[10px] text-lab-muted">
        <span>IMG_PORTRAIT // PARTICLE_FIELD</span>
        <span className="text-lab-cyan">{useParticles ? "ACTIVE" : "STATIC"}</span>
      </div>

      <div className="relative aspect-[6/7] w-full bg-lab-bg">
        {/* Accessible static image fallback */}
        <img
          src={siteContent.person.portraitUrl}
          alt={`Foto portrait ${siteContent.person.shortName}, Backend Developer dan IoT Engineer`}
          onError={() => setImgError(true)}
          className={cn(
            "h-full w-full object-cover",
            useParticles ? "opacity-0" : "opacity-100",
            imgError && "hidden"
          )}
        />

        {imgError && !useParticles && (
          <div
            role="img"
            aria-label={`Portrait placeholder ${siteContent.person.shortName}`}
            className="bg-lab-grid flex h-full w-full flex-col items-center justify-center p-6 text-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-lab-cyan/40 bg-lab-surface font-mono text-2xl font-semibold text-lab-cyan">
              AJS
            </div>
            <p className="mt-4 font-mono text-xs text-lab-muted">
              public/images/portrait.jpg
            </p>
          </div>
        )}

        {useParticles && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full cursor-crosshair"
          />
        )}
      </div>
    </div>
  );
}

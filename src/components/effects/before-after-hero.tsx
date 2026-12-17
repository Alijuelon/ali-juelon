// Narrative: Perbandingan interaktif SIMDA (pencarian manual lambat vs RBAC Laravel 40% lebih cepat) untuk membuktikan dampak terukur.
import React, { useState, useRef } from "react";
import { GripVertical, Clock, Zap, Columns2 } from "lucide-react";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

interface BeforeAfterHeroProps {
  className?: string;
}

export function BeforeAfterHero({ className }: BeforeAfterHeroProps) {
  const { reducedMotion } = useMotionCapability();
  const [value, setValue] = useState(55);
  const [fallbackView, setFallbackView] = useState<"before" | "after">("after");
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setValue(Math.max(5, Math.min(95, Math.round(pct))));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setValue((v) => Math.max(5, v - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setValue((v) => Math.min(95, v + 5));
    }
  };

  if (!features.beforeAfterHero || reducedMotion) {
    return (
      <div className={cn("rounded-xl border border-lab-hairline bg-lab-bg p-4", className)}>
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs text-lab-muted">
            SIMDA BENCHMARK — {fallbackView === "before" ? "SEBELUM" : "SESUDAH"}
          </span>
          <button
            type="button"
            onClick={() => setFallbackView((v) => (v === "before" ? "after" : "before"))}
            className="inline-flex items-center gap-1.5 rounded-md border border-lab-hairline bg-lab-surface px-2.5 py-1 font-mono text-xs text-lab-cyan hover:border-lab-cyan/60"
          >
            <Columns2 className="h-3.5 w-3.5" />
            Toggle {fallbackView === "before" ? "After" : "Before"}
          </button>
        </div>
        {fallbackView === "before" ? <BeforePanel /> : <AfterPanel />}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Perbandingan SIMDA sebelum dan sesudah implementasi Laravel RBAC (40% lebih cepat)"
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={value}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        className="relative h-64 w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-lab-hairline bg-lab-bg sm:h-72"
      >
        {/* AFTER Layer (full width underneath) */}
        <div className="absolute inset-0">
          <AfterPanel />
        </div>

        {/* BEFORE Layer (clipped by slider value) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <BeforePanel />
        </div>

        {/* Corner Badges */}
        <span className="pointer-events-none absolute left-3 top-3 rounded border border-lab-amber/40 bg-lab-bg/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-lab-amber">
          BEFORE · MANUAL
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded border border-lab-cyan/40 bg-lab-bg/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-lab-cyan">
          AFTER · 40% FASTER
        </span>

        {/* Glowing Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-lab-cyan shadow-[0_0_16px_rgba(34,211,238,0.85)]"
          style={{ left: `${value}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lab-cyan bg-lab-bg text-lab-cyan shadow-lg">
            <GripVertical className="h-4 w-4" />
          </div>
        </div>
      </div>
      <p className="font-mono text-[11px] text-lab-muted">
        Geser pembatas atau gunakan tombol panah kiri/kanan untuk membandingkan ({value}%).
      </p>
    </div>
  );
}

function BeforePanel() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#131110] p-4 pt-11">
      <div className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs text-lab-amber">
          <Clock className="h-3.5 w-3.5" />
          <span>Pencarian Arsip Manual · ~12.4 menit / berkas</span>
        </div>
        <div className="grid grid-cols-2 gap-2 opacity-80">
          {["Folder_2022_Final_v2", "Dokumen_Akred_Scan", "Lampiran_Uncategorized", "Backup_Drive_Lokal"].map(
            (name) => (
              <div
                key={name}
                className="truncate rounded border border-lab-amber/20 bg-lab-surface/60 px-2.5 py-2 font-mono text-[11px] text-lab-muted"
              >
                / {name}
              </div>
            )
          )}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-lab-hairline pt-2 font-mono text-[11px] text-lab-amber/80">
        <span>STATUS: TANPA INDEKS RBAC</span>
        <span>LATENCY: HIGH</span>
      </div>
    </div>
  );
}

function AfterPanel() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B1014] p-4 pt-11">
      <div className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs text-lab-cyan">
          <Zap className="h-3.5 w-3.5" />
          <span>Laravel + MySQL RBAC · Pencarian 40% Lebih Cepat</span>
        </div>
        <div className="overflow-hidden rounded border border-lab-cyan/25 bg-lab-surface/80">
          <div className="grid grid-cols-3 border-b border-lab-hairline px-3 py-1.5 font-mono text-[10px] text-lab-muted">
            <span>KODE STANDAR</span>
            <span>ROLE AKSES</span>
            <span className="text-right">STATUS</span>
          </div>
          {[
            { code: "STD-01.Visi", role: "Auditor", status: "VERIFIED" },
            { code: "STD-04.SDM", role: "Admin Prodi", status: "INDEXED" },
            { code: "STD-09.Luaran", role: "Kaprodi", status: "READY" },
          ].map((row) => (
            <div
              key={row.code}
              className="grid grid-cols-3 items-center border-b border-lab-hairline/60 px-3 py-1.5 font-mono text-[11px] last:border-none"
            >
              <span className="text-lab-text">{row.code}</span>
              <span className="text-lab-muted">{row.role}</span>
              <span className="text-right text-lab-cyan">{row.status}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-lab-hairline pt-2 font-mono text-[11px] text-lab-cyan/90">
        <span>HKI No. EC002025186412</span>
        <span>QUERY: &lt; 45ms</span>
      </div>
    </div>
  );
}

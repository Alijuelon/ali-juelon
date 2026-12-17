// Narrative: Arsitektur perangkat Hydrofarm IoT terurai secara radial saat discroll untuk menunjukkan setiap subsistem hardware.
import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Layers } from "lucide-react";
import { features, siteContent } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";
import { cn } from "@/lib/utils";

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const PART_LAYOUT: Array<{
  id: string;
  base: [number, number, number];
  exploded: [number, number, number];
  size: [number, number, number];
}> = [
  { id: "arduino", base: [0, 0, 0], exploded: [-1.7, 0.7, 0.4], size: [1.1, 0.18, 0.8] },
  { id: "esp", base: [0, 0.25, 0], exploded: [0, 1.4, 0.2], size: [0.65, 0.16, 0.5] },
  { id: "relay", base: [0.7, -0.1, 0], exploded: [1.7, 0.5, -0.3], size: [0.7, 0.22, 0.55] },
  { id: "sensor", base: [-0.7, -0.15, 0.2], exploded: [-1.5, -1.0, 0.6], size: [0.4, 0.75, 0.4] },
  { id: "pompa", base: [0.5, -0.35, -0.2], exploded: [1.5, -1.05, 0.4], size: [0.65, 0.55, 0.65] },
  { id: "power", base: [0, -0.38, 0], exploded: [0, -1.35, -0.5], size: [1.2, 0.22, 0.85] },
];

function HydrofarmAssembly({ exploded }: { exploded: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshesRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
    PART_LAYOUT.forEach((part, idx) => {
      const mesh = meshesRef.current[idx];
      if (!mesh) return;
      const target = exploded ? part.exploded : part.base;
      mesh.position.lerp(new THREE.Vector3(...target), 0.09);
    });
  });

  return (
    <group ref={groupRef}>
      {PART_LAYOUT.map((layout, idx) => {
        const meta = siteContent.hydrofarmParts[idx];
        return (
          <mesh
            key={layout.id}
            ref={(el) => {
              meshesRef.current[idx] = el;
            }}
            position={layout.base}
          >
            <boxGeometry args={layout.size} />
            <meshStandardMaterial
              color={meta.color}
              metalness={0.35}
              roughness={0.4}
              transparent
              opacity={0.9}
            />
            <Html
              position={[0, layout.size[1] / 2 + 0.22, 0]}
              center
              distanceFactor={6}
              style={{ pointerEvents: "none" }}
            >
              <div className="whitespace-nowrap rounded border border-lab-hairline bg-lab-bg/90 px-1.5 py-0.5 font-mono text-[10px] text-lab-text shadow">
                {meta.label}
              </div>
            </Html>
          </mesh>
        );
      })}
    </group>
  );
}

function SchematicFallback({
  exploded,
  onToggle,
}: {
  exploded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-lab-bg p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-lab-cyan">
          HYDROFARM_ASSEMBLY // 6-MODUL SKEMATIK
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="rounded border border-lab-hairline bg-lab-surface px-2.5 py-1 font-mono text-[10px] text-lab-text hover:border-lab-cyan/60"
        >
          {exploded ? "Rakit" : "Urai"}
        </button>
      </div>
      <div
        className={cn(
          "my-auto grid grid-cols-2 gap-2.5 transition-all duration-300 sm:grid-cols-3",
          exploded ? "gap-4 scale-[1.01]" : "gap-2"
        )}
      >
        {siteContent.hydrofarmParts.map((part) => (
          <div
            key={part.id}
            className="rounded-lg border border-lab-hairline bg-lab-surface p-2.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: part.color }}
              />
              <span className="font-mono text-xs font-medium text-lab-text">
                {part.label}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-lab-muted">{part.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExplodedView({ className }: { className?: string }) {
  const { reducedMotion, isMobile } = useMotionCapability();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [exploded, setExploded] = useState(true);

  const use3D = features.explodedView && !reducedMotion && !isMobile;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setExploded(true);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <SchematicFallback exploded={exploded} onToggle={() => setExploded((v) => !v)} />
  );

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative h-72 w-full overflow-hidden rounded-xl border border-lab-hairline bg-lab-bg",
        className
      )}
    >
      {use3D && inView ? (
        <CanvasErrorBoundary fallback={fallback}>
          <div className="absolute right-3 top-3 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-lab-hairline bg-lab-surface/90 px-2.5 py-1 font-mono text-[11px] text-lab-cyan hover:border-lab-cyan/60"
            >
              <Layers className="h-3.5 w-3.5" />
              {exploded ? "Assemble" : "Explode"}
            </button>
          </div>
          <Suspense fallback={fallback}>
            <Canvas dpr={[1, 2]} camera={{ position: [0, 1.4, 4.8], fov: 42 }}>
              <ambientLight intensity={0.75} />
              <directionalLight position={[4, 6, 4]} intensity={1.1} />
              <pointLight position={[-3, -2, 3]} intensity={0.6} color="#22D3EE" />
              <HydrofarmAssembly exploded={exploded} />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

// Narrative: Latar hero bergerak seperti permukaan cairan data yang bereaksi terhadap kecepatan kursor.
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { features } from "@/content/site";
import { useMotionCapability } from "./reduced-motion";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float d = distance(uv, uMouse);
    float ripple = exp(-d * 4.5) * uIntensity;
    float n = noise(uv * 4.0 + uTime * 0.15) * 0.5 + noise(uv * 8.0 - uTime * 0.1) * 0.25;
    vec2 distorted = uv + vec2(n - 0.35) * (0.04 + ripple * 0.09);

    vec3 bg = vec3(0.039, 0.043, 0.051);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    float cyanBand = smoothstep(0.35, 0.85, noise(distorted * 3.0 + vec2(0.0, uTime * 0.08)));
    float amberBand = smoothstep(0.55, 0.95, noise(distorted * 2.5 - vec2(uTime * 0.06, 0.0)));

    vec3 col = bg + cyan * cyanBand * (0.07 + ripple * 0.14) + amber * amberBand * 0.045;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function LiquidPlane({ pointerRef }: { pointerRef: React.MutableRefObject<{ x: number; y: number; speed: number }> }) {
  const { invalidate } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uIntensity: { value: 0.2 },
    }),
    []
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      if (pointerRef.current.speed > 0.01) {
        invalidate();
      }
    }, 32);
    return () => window.clearInterval(id);
  }, [invalidate, pointerRef]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uMouse.value.lerp(
      new THREE.Vector2(pointerRef.current.x, 1 - pointerRef.current.y),
      0.1
    );
    pointerRef.current.speed *= 0.9;
    uniforms.uIntensity.value = THREE.MathUtils.lerp(
      uniforms.uIntensity.value,
      0.2 + pointerRef.current.speed,
      0.1
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export function LiquidDistortion({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const { reducedMotion, isMobile, isCoarsePointer } = useMotionCapability();
  const [inView, setInView] = useState(true);
  const pointerRef = useRef({ x: 0.5, y: 0.5, speed: 0.2 });

  const useWebGL =
    features.liquidDistortion && !reducedMotion && !isMobile && !isCoarsePointer;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !useWebGL) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const dist = Math.hypot(nx - pointerRef.current.x, ny - pointerRef.current.y);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.speed = Math.min(1, dist * 12);
    };

    el.addEventListener("mousemove", onMove);
    return () => {
      observer.disconnect();
      el.removeEventListener("mousemove", onMove);
    };
  }, [containerRef, useWebGL]);

  if (!useWebGL || !inView) {
    return (
      <div
        aria-hidden="true"
        className="liquid-fallback-bg pointer-events-none absolute inset-0 opacity-90"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-90">
      <Suspense fallback={<div className="liquid-fallback-bg h-full w-full" />}>
        <Canvas
          dpr={[1, 2]}
          frameloop="demand"
          gl={{ antialias: false, powerPreference: "low-power" }}
          camera={{ position: [0, 0, 1] }}
        >
          <LiquidPlane pointerRef={pointerRef} />
        </Canvas>
      </Suspense>
    </div>
  );
}

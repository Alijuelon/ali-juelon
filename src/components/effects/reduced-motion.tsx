// Narrative: Menghormati preferensi aksesibilitas pengguna dan mendeteksi kapabilitas perangkat (pointer & layar).
import React, { createContext, useContext, useEffect, useState } from "react";

interface MotionCapabilityContextValue {
  reducedMotion: boolean;
  isCoarsePointer: boolean;
  isMobile: boolean;
}

const MotionCapabilityContext = createContext<MotionCapabilityContextValue>({
  reducedMotion: false,
  isCoarsePointer: false,
  isMobile: false,
});

export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<MotionCapabilityContextValue>({
    reducedMotion: false,
    isCoarsePointer: false,
    isMobile: false,
  });

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: coarse)");
    const mobileMq = window.matchMedia("(max-width: 767px)");

    const update = () => {
      setState({
        reducedMotion: motionMq.matches,
        isCoarsePointer: pointerMq.matches,
        isMobile: mobileMq.matches,
      });
    };

    update();
    motionMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);
    mobileMq.addEventListener("change", update);

    return () => {
      motionMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
      mobileMq.removeEventListener("change", update);
    };
  }, []);

  return (
    <MotionCapabilityContext.Provider value={state}>
      {children}
    </MotionCapabilityContext.Provider>
  );
}

export function useMotionCapability() {
  return useContext(MotionCapabilityContext);
}

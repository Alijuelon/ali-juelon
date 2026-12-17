export const EASE = [0.22, 1, 0.36, 1] as const; // easeOutExpo-ish

export const DUR = {
  fast: 0.25,
  base: 0.5,
  slow: 0.9,
} as const;

export const STAGGER = 0.04;

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: DUR.base, ease: EASE },
} as const;

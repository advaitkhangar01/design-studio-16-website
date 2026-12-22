import type { Transition, Variants } from "motion/react";

/**
 * Centralized Design Studio 16 Motion Configuration
 *
 * Restraint, precision, and architectural poise.
 * No bouncy springs, no character-by-character gimmicks, no distracting motion.
 */
export const MOTION_CONFIG = {
  ease: {
    architectural: [0.22, 1, 0.36, 1] as const,
    editorial: [0.19, 1, 0.22, 1] as const,
    subtle: [0.25, 0.1, 0.25, 1] as const,
  },
  gsapEase: {
    architectural: "power3.out",
    editorial: "expo.out",
    line: "power2.inOut",
  },
  duration: {
    fast: 0.22,
    base: 0.42,
    slow: 0.54,
    hero: 0.52,
    line: 0.6,
  },
  stagger: {
    tight: 0.04,
    base: 0.055,
    relaxed: 0.08,
  },
  distance: {
    eyebrow: 8,
    heading: 14,
    subheading: 10,
    body: 10,
    image: 12,
    cta: 8,
  },
  viewport: {
    once: true,
    amount: "some" as const,
    margin: "0px 0px 40px 0px",
  },
  breakpoints: {
    desktop: "(min-width: 1024px)",
    tablet: "(min-width: 768px) and (max-width: 1023px)",
    mobile: "(max-width: 767px)",
    reducedMotion: "(prefers-reduced-motion: reduce)",
  },
} as const;

export const architecturalTransition: Transition = {
  duration: MOTION_CONFIG.duration.base,
  ease: MOTION_CONFIG.ease.architectural,
};

export const editorialTransition: Transition = {
  duration: MOTION_CONFIG.duration.slow,
  ease: MOTION_CONFIG.ease.editorial,
};

export function makeTextVariants(
  yOffset: number = MOTION_CONFIG.distance.body,
  duration: number = MOTION_CONFIG.duration.base
): Variants {
  return {
    hidden: { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: MOTION_CONFIG.ease.architectural,
      },
    },
  };
}

export const MOTION_VARIANTS = {
  eyebrow: makeTextVariants(MOTION_CONFIG.distance.eyebrow, 0.44),
  hero: makeTextVariants(MOTION_CONFIG.distance.heading, MOTION_CONFIG.duration.hero),
  heading: makeTextVariants(MOTION_CONFIG.distance.heading, MOTION_CONFIG.duration.base),
  subheading: makeTextVariants(MOTION_CONFIG.distance.subheading, MOTION_CONFIG.duration.base),
  body: makeTextVariants(MOTION_CONFIG.distance.body, MOTION_CONFIG.duration.base),
  meta: makeTextVariants(8, 0.42),
  cta: makeTextVariants(MOTION_CONFIG.distance.cta, 0.48),
  image: {
    hidden: { opacity: 0, y: MOTION_CONFIG.distance.image },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_CONFIG.duration.slow,
        ease: MOTION_CONFIG.ease.editorial,
      },
    },
  } satisfies Variants,
  staggerContainer: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: MOTION_CONFIG.stagger.base,
      },
    },
  } satisfies Variants,
  staggerItem: {
    hidden: { opacity: 0, y: MOTION_CONFIG.distance.body },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_CONFIG.duration.base,
        ease: MOTION_CONFIG.ease.architectural,
      },
    },
  } satisfies Variants,
} as const;

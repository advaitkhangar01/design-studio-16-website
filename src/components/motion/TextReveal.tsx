"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

export type TextRevealVariant =
  | "eyebrow"
  | "hero"
  | "heading"
  | "subheading"
  | "body"
  | "meta"
  | "cta";

type TextRevealTag =
  | "div"
  | "p"
  | "span"
  | "h1"
  | "h2"
  | "h3"
  | "h4";

interface TextRevealProps {
  children: ReactNode;
  as?: TextRevealTag;
  variant?: TextRevealVariant;
  delay?: number;
  className?: string;
  /** Animate immediately on mount (for above-the-fold hero content) */
  immediate?: boolean;
  /** Subtle horizontal mask-safe vertical clip reveal for display headings */
  clipReveal?: boolean;
}

const DISTANCE_BY_VARIANT: Record<TextRevealVariant, number> = {
  eyebrow: MOTION_CONFIG.distance.eyebrow,
  hero: MOTION_CONFIG.distance.heading,
  heading: MOTION_CONFIG.distance.heading,
  subheading: MOTION_CONFIG.distance.subheading,
  body: MOTION_CONFIG.distance.body,
  meta: 8,
  cta: MOTION_CONFIG.distance.cta,
};

const DURATION_BY_VARIANT: Record<TextRevealVariant, number> = {
  eyebrow: 0.34,
  hero: MOTION_CONFIG.duration.hero,
  heading: MOTION_CONFIG.duration.base,
  subheading: MOTION_CONFIG.duration.base,
  body: MOTION_CONFIG.duration.base,
  meta: 0.32,
  cta: 0.36,
};

export function TextReveal({
  children,
  as = "div",
  variant = "body",
  delay = 0,
  className = "",
  immediate = false,
  clipReveal = false,
}: TextRevealProps) {
  const Component = motion[as];
  const distance = DISTANCE_BY_VARIANT[variant];
  const duration = DURATION_BY_VARIANT[variant];

  const initialState = immediate
    ? false
    : clipReveal
      ? { opacity: 0.92, y: distance + 6 }
      : { opacity: 0.92, y: distance };

  const visibleState = { opacity: 1, y: 0 };

  const transition = {
    duration,
    delay,
    ease: MOTION_CONFIG.ease.architectural,
  };

  if (clipReveal) {
    return (
      <div className="overflow-x-visible overflow-y-clip">
        <Component
          className={className}
          initial={initialState}
          {...(immediate
            ? { animate: visibleState }
            : { whileInView: visibleState, viewport: MOTION_CONFIG.viewport })}
          transition={transition}
        >
          {children}
        </Component>
      </div>
    );
  }

  return (
    <Component
      className={className}
      initial={initialState}
      {...(immediate
        ? { animate: visibleState }
        : { whileInView: visibleState, viewport: MOTION_CONFIG.viewport })}
      transition={transition}
    >
      {children}
    </Component>
  );
}

"use client";

import { MotionConfig } from "motion/react";

interface AnimationProviderProps {
  children: React.ReactNode;
}

/**
 * Centralized animation context wrapping the entire application.
 * - Enforces prefers-reduced-motion="user" globally for Motion for React.
 * - Keeps a single lightweight GPU-composited motion engine across routes.
 */
export function AnimationProvider({ children }: AnimationProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}

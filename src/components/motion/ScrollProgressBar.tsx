"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Ultra-subtle burnt-orange architectural reading progress indicator pinned
 * along the bottom edge of the header. Driven purely by GPU-composited scaleX
 * via Motion's useScroll (no ScrollTrigger layout recalculation).
 */
export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-[#DF6A34]/90 will-change-transform"
      />
    </div>
  );
}

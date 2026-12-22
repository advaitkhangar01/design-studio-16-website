"use client";

import { motion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface ArchitecturalRuleProps {
  className?: string;
  colorClass?: string;
  delay?: number;
}

/**
 * Fine horizontal architectural divider line that reveals smoothly from the
 * left edge using GPU-composited scaleX. Instant full width under reduced motion.
 */
export function ArchitecturalRule({
  className = "",
  colorClass = "bg-[#B9B5AF]/60",
  delay = 0,
}: ArchitecturalRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{
        duration: MOTION_CONFIG.duration.line,
        delay,
        ease: MOTION_CONFIG.ease.architectural,
      }}
      className={`h-px w-full origin-left ${colorClass} ${className}`}
    />
  );
}

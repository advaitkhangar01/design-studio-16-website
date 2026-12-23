"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Lightweight viewport-triggered reveal wrapper for editorial sections.
 * Uses amount: "some" so tall sections are never trapped invisible.
 */
export function SectionReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: SectionRevealProps) {
  return (
    <motion.div
      className={className}
      initial={immediate ? false : { opacity: 0.92, y: MOTION_CONFIG.distance.body }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: MOTION_CONFIG.viewport,
          })}
      transition={{
        duration: MOTION_CONFIG.duration.base,
        delay,
        ease: MOTION_CONFIG.ease.architectural,
      }}
    >
      {children}
    </motion.div>
  );
}

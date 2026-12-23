"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Zero-crop photographic reveal.
 * Uses subtle opacity and gentle vertical settle only — never zooms, clips,
 * or alters original aspect ratio.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  return (
    <motion.div
      className={className}
      initial={immediate ? false : { opacity: 0.92, y: MOTION_CONFIG.distance.image }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: MOTION_CONFIG.viewport,
          })}
      transition={{
        duration: MOTION_CONFIG.duration.slow,
        delay,
        ease: MOTION_CONFIG.ease.editorial,
      }}
    >
      {children}
    </motion.div>
  );
}

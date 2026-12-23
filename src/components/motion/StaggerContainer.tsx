"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function StaggerContainer({
  children,
  className = "",
  stagger = MOTION_CONFIG.stagger.base,
  delayChildren = 0,
  immediate = false,
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: MOTION_CONFIG.viewport })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0.92, y: MOTION_CONFIG.distance.body },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_CONFIG.duration.base,
            ease: MOTION_CONFIG.ease.architectural,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

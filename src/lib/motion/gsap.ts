"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motion/config";

let registered = false;

/**
 * Safely registers GSAP ScrollTrigger once on the client.
 */
export function getGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/**
 * Returns true if the visitor prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOTION_CONFIG.breakpoints.reducedMotion).matches;
}

/**
 * Shared ScrollTrigger defaults so sections reveal naturally without
 * trapping content invisible.
 */
export function baseScrollTrigger(
  trigger: gsap.DOMTarget,
  overrides: ScrollTrigger.Vars = {}
): ScrollTrigger.Vars {
  return {
    trigger,
    start: "top 88%",
    once: true,
    ...overrides,
  };
}

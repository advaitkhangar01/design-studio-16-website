"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { MOTION_CONFIG } from "@/lib/motion/config";

export interface HeroPlate {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

interface HeroShowcaseProps {
  plates: readonly HeroPlate[];
  children: React.ReactNode;
}

const AUTO_ADVANCE_MS = 3200;

/**
 * Full-bleed architectural hero sized to the desktop viewport.
 *
 * - Preloads upcoming plates so cross-fades never flash or stall decoding.
 * - Pauses auto-advance when the tab is hidden or the hero is offscreen.
 * - Uses GPU-composited opacity cross-fades over a persistent backdrop.
 */
export function HeroShowcase({ plates, children }: HeroShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({ 0: true });
  const [isVisible, setIsVisible] = useState(true);

  const plateCount = plates.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -20]);
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, shouldReduceMotion ? 1 : 0.78]
  );

  // Track hero visibility so auto-advance pauses when scrolled away
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload the next plate ahead of time so transitions are instant
  useEffect(() => {
    if (plateCount <= 1) return;
    const nextIndex = (activeIndex + 1) % plateCount;
    if (loadedMap[nextIndex]) return;

    const img = new window.Image();
    img.decoding = "async";
    img.src = plates[nextIndex].src;
    img.onload = () => {
      setLoadedMap((prev) => (prev[nextIndex] ? prev : { ...prev, [nextIndex]: true }));
    };
  }, [activeIndex, loadedMap, plateCount, plates]);

  // Auto-advance only when visible and tab is active
  useEffect(() => {
    if (plateCount <= 1 || !isVisible) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % plateCount;
        return loadedMap[next] ? next : prev;
      });
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, loadedMap, plateCount]);

  return (
    <section
      ref={sectionRef}
      className="ds16-hero-fullscreen relative flex w-full flex-col justify-end overflow-hidden bg-[#0B0B0D]"
    >
      {/* Plane 0: Layered full-bleed background photography with GPU opacity crossfade */}
      <div className="pointer-events-none absolute inset-0">
        {plates.map((plate, idx) => {
          const isActive = idx === activeIndex;
          const shouldRender = idx === 0 || loadedMap[idx] || isActive;
          if (!shouldRender) return null;

          return (
            <motion.img
              key={plate.src}
              src={plate.src}
              alt={isActive ? plate.alt : ""}
              aria-hidden={isActive ? undefined : true}
              width={plate.width}
              height={plate.height}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "low"}
              decoding="async"
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.15 : 0.6,
                ease: MOTION_CONFIG.ease.editorial,
              }}
              className="absolute inset-0 h-full w-full object-cover object-center will-change-[opacity]"
            />
          );
        })}
      </div>

      {/* Plane 1: 10% black tint over images + bottom scrim for text & buttons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#0B0B0D]/95 via-[#0B0B0D]/68 to-transparent"
      />

      {/* Plane 2: Subtle static drafting grid */}
      <div
        aria-hidden="true"
        className="ds16-hero-grid-dark pointer-events-none absolute inset-0"
      />

      {/* Subtle corner registration marks */}
      <svg
        aria-hidden="true"
        viewBox="0 0 60 60"
        className="pointer-events-none absolute top-5 left-5 hidden h-7 w-7 text-[#DF6A34]/65 xl:block"
        fill="none"
      >
        <path d="M1 24V1H24" stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 60 60"
        className="pointer-events-none absolute right-5 bottom-5 hidden h-7 w-7 text-[#FFFFFF]/35 xl:block"
        fill="none"
      >
        <path d="M59 36V59H36" stroke="currentColor" strokeWidth="1.25" />
      </svg>

      {/* Plane 3: Bottom editorial 12-column content block */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="ds16-container relative z-10 pb-8 pt-16 will-change-[transform,opacity] sm:pb-10 sm:pt-24 md:pb-12 md:pt-28 lg:pb-14"
      >
        <div className="border-t border-[#FFFFFF]/22 pt-6 md:pt-8">
          {children}
        </div>
      </motion.div>
    </section>
  );
}

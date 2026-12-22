"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface ArchitecturalSequenceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight IntersectionObserver + CSS sequence container.
 * Animates `[data-ds16-seq]` elements smoothly via GPU opacity/transform and
 * `[data-ds16-draw]` SVG strokes using normalized pathLength="1" without
 * forcing synchronous layout reflows via getTotalLength().
 */
export function ArchitecturalSequence({
  children,
  className = "",
}: ArchitecturalSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia(MOTION_CONFIG.breakpoints.reducedMotion).matches
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 40px 0px", threshold: 0.01 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-ds16-seq-root={revealed ? "visible" : "hidden"}
      className={`ds16-seq-root ${className}`}
    >
      {children}
    </div>
  );
}

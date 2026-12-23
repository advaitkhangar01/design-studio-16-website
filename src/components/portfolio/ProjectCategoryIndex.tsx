"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORY_INDEX,
  type ProjectCategoryIndexItem,
} from "@/data/projectCategoryIndex";

interface ProjectCategoryIndexProps {
  onSelectCategory: (categoryId: string) => void;
  archiveCount?: number;
}

function CategoryTile({
  item,
  index,
  onSelectCategory,
}: {
  item: ProjectCategoryIndexItem;
  index: number;
  onSelectCategory: (categoryId: string) => void;
}) {
  const isPriority = index < 3;
  const isLongLabel = item.label.length > 24;

  return (
    <Link
      href={item.href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        onSelectCategory(item.id);
      }}
      aria-label={`View ${item.label} projects (category ${item.number})`}
      className="group relative block w-full border border-[#B9B5AF]/45 bg-[#F4F1EB] p-0 outline-none transition-colors duration-200 hover:border-[#DF6A34] focus-visible:ring-2 focus-visible:ring-[#DF6A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EB]"
    >
      {/* Standardized neutral 16:10 frame with zero-crop object-contain */}
      <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-[#EFECE6] p-1.5">
        <img
          src={item.imageSrc}
          alt={item.alt}
          width={item.naturalWidth}
          height={item.naturalHeight}
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "auto"}
          decoding="async"
          className="m-0 block h-full w-full object-contain object-center p-0 grayscale contrast-[1.08] transition-[filter] duration-300 ease-out group-hover:grayscale-0 group-hover:contrast-[1.04]"
        />
      </div>

      {/* Signature upper-left DS16 Burnt Orange rectangular label */}
      <div className="absolute left-0 top-3 z-10 flex min-h-[34px] max-w-[calc(100%-0.75rem)] items-center justify-between gap-2 bg-[#DF6A34] px-3 py-1.5 text-[#FFFFFF] transition-colors duration-200 group-hover:bg-[#C95522] sm:top-3.5 sm:min-h-[36px] sm:gap-2.5 sm:px-3.5">
        <span
          className={`font-sans font-semibold uppercase leading-tight text-[#FFFFFF] ${
            isLongLabel
              ? "text-[11px] tracking-[0.04em] sm:text-[11px]"
              : "text-[11px] tracking-[0.08em]"
          }`}
        >
          {item.label}
        </span>

        <span className="flex shrink-0 items-center gap-1">
          <span className="font-display text-[17px] font-semibold leading-none tabular-nums text-[#FFFFFF] sm:text-[18px]">
            {item.number}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-[#FFFFFF]/90 opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100"
          />
        </span>
      </div>
    </Link>
  );
}

/**
 * Symmetrical 12-category photographic Project Index adapted from the original
 * Design Studio 16 website (`pages/past-works.html`) into the current light theme.
 *
 * Uses a strict 3-column CSS grid on desktop (4 rows × 3 equal columns), 2 equal
 * columns on tablet (768–1023px), and 1 column on mobile (<768px).
 * Every tile shares a standardized 16:9 presentation frame with `object-contain`
 * so photographs remain completely uncropped and undistorted.
 */
export function ProjectCategoryIndex({
  onSelectCategory,
  archiveCount,
}: ProjectCategoryIndexProps) {
  return (
    <div
      id="project-index"
      className="relative pb-6 pt-4 md:pb-8 md:pt-6"
      aria-labelledby="project-index-heading"
    >
      {/* Subtle burnt-orange ambient highlight anchored near the section heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-full max-w-2xl -translate-x-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 42%, rgba(223, 106, 52, 0.09) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mb-8 text-center md:mb-11">
        <p className="font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-[#77736E]">
          EXPLORE BY CATEGORY
        </p>
        <h2
          id="project-index-heading"
          className="font-display mt-2.5 text-[clamp(2rem,4vw,3.125rem)] font-bold uppercase leading-[0.98] tracking-[0.14em] text-[#0B0B0D]"
        >
          PROJECT INDEX
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-3.5 block h-[2px] w-10 bg-[#DF6A34]"
        />
      </div>

      {/* Strict equal-width grid: 3 cols desktop (1024px+), 2 cols tablet (768px+), 1 col mobile */}
      <div className="grid w-full grid-cols-1 items-start gap-3 md:grid-cols-2 lg:grid-cols-3">
        {PROJECT_CATEGORY_INDEX.map((item, index) => (
          <CategoryTile
            key={item.id}
            item={item}
            index={index}
            onSelectCategory={onSelectCategory}
          />
        ))}
      </div>

      {typeof archiveCount === "number" && archiveCount > 0 && (
        <div className="mt-10 flex justify-center border-t border-[#B9B5AF]/40 pt-6">
          <Link
            href="/projects?category=legacy"
            onClick={(e) => {
              if (
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey ||
                e.button !== 0
              ) {
                return;
              }
              e.preventDefault();
              onSelectCategory("legacy");
            }}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
          >
            <span>Legacy Archive Collections ({archiveCount})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

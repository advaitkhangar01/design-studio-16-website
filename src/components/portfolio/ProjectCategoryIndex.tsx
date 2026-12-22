"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORY_INDEX,
  PROJECT_CATEGORY_ROWS,
  PROJECT_CATEGORY_TABLET_ROWS,
  type ProjectCategoryIndexItem,
} from "@/data/projectCategoryIndex";

interface ProjectCategoryIndexProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

function CategoryTile({
  item,
  index,
  isSelected,
  onSelectCategory,
}: {
  item: ProjectCategoryIndexItem;
  index: number;
  isSelected: boolean;
  onSelectCategory: (categoryId: string) => void;
}) {
  const isPriority = index < 3;

  return (
    <Link
      href={item.href}
      scroll={false}
      onClick={(e) => {
        // Allow standard browser behavior for modified/new-tab clicks.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        onSelectCategory(item.id);
      }}
      aria-label={`View ${item.label} projects (category ${item.number})`}
      aria-current={isSelected ? "true" : undefined}
      className={`group relative block w-full bg-[#0B0B0D] outline-none transition-shadow duration-200 focus-visible:ring-2 focus-visible:ring-[#DF6A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EB] ${
        isSelected ? "ring-2 ring-[#DF6A34] ring-offset-2 ring-offset-[#F4F1EB]" : ""
      }`}
    >
      {/* Natural aspect-ratio image frame — zero cropping, zero object-fit: cover */}
      <img
        src={item.imageSrc}
        alt={item.alt}
        width={item.naturalWidth}
        height={item.naturalHeight}
        loading={isPriority ? "eager" : "lazy"}
        fetchPriority={isPriority ? "high" : "auto"}
        decoding="async"
        className="block h-auto w-full object-contain grayscale contrast-[1.1] transition-[filter] duration-300 ease-out group-hover:brightness-95 group-hover:contrast-[1.18]"
      />

      {/* Signature upper-left DS16 Burnt Orange rectangular label */}
      <div
        className={`absolute left-0 top-3.5 z-10 flex max-w-[calc(100%-0.75rem)] items-center justify-between gap-2.5 bg-[#DF6A34] px-3 py-1.5 text-[#FFFFFF] transition-colors duration-200 sm:top-4 sm:gap-3 sm:px-3.5 sm:py-2 ${
          isSelected ? "bg-[#0B0B0D]" : "group-hover:bg-[#C95522]"
        }`}
      >
        <span className="font-sans text-[10px] font-semibold uppercase leading-tight tracking-[0.09em] text-[#FFFFFF] sm:text-[11px]">
          {item.label}
        </span>

        <span className="flex shrink-0 items-center gap-1">
          <span className="font-display text-[17px] font-semibold leading-none tabular-nums text-[#FFFFFF] sm:text-[19px]">
            {item.number}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className={`h-3.5 w-3.5 shrink-0 transition-opacity duration-200 ${
              isSelected
                ? "text-[#DF6A34] opacity-100"
                : "text-[#FFFFFF]/90 opacity-85 lg:opacity-0 lg:group-hover:opacity-100"
            }`}
          />
        </span>
      </div>
    </Link>
  );
}

/**
 * 12-category photographic Project Index adapted from the original Design Studio 16
 * website (`pages/past-works.html`) into the current light-theme design system.
 *
 * Desktop layout uses sequential proportional 3-item rows so every photograph
 * retains its natural uncropped aspect ratio while rows align cleanly top and bottom.
 */
export function ProjectCategoryIndex({
  selectedCategory,
  onSelectCategory,
}: ProjectCategoryIndexProps) {
  return (
    <div
      id="project-index"
      className="relative pb-12 pt-4 md:pb-16 md:pt-6"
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

      {/* Desktop: 4 sequential rows of 3, proportionally balanced so zero photos are cropped */}
      <div className="hidden lg:flex lg:flex-col lg:gap-4">
        {PROJECT_CATEGORY_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex flex-row items-start gap-4">
            {row.map((item, colIdx) => {
              const ratio = item.naturalWidth / item.naturalHeight;
              return (
                <div
                  key={item.id}
                  style={{ flexGrow: ratio, flexBasis: 0 }}
                  className="min-w-0"
                >
                  <CategoryTile
                    item={item}
                    index={rowIdx * 3 + colIdx}
                    isSelected={selectedCategory === item.id}
                    onSelectCategory={onSelectCategory}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Tablet (2-column proportional rows): zero cropping and zero vertical dead gaps */}
      <div className="hidden sm:flex sm:flex-col sm:gap-4 lg:hidden">
        {PROJECT_CATEGORY_TABLET_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex flex-row items-start gap-4">
            {row.map((item, colIdx) => {
              const ratio = item.naturalWidth / item.naturalHeight;
              return (
                <div
                  key={item.id}
                  style={{ flexGrow: ratio, flexBasis: 0 }}
                  className="min-w-0"
                >
                  <CategoryTile
                    item={item}
                    index={rowIdx * 2 + colIdx}
                    isSelected={selectedCategory === item.id}
                    onSelectCategory={onSelectCategory}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Mobile (1 column): exact sequential order, natural heights */}
      <div className="grid grid-cols-1 items-start gap-3.5 sm:hidden">
        {PROJECT_CATEGORY_INDEX.map((item, index) => (
          <CategoryTile
            key={item.id}
            item={item}
            index={index}
            isSelected={selectedCategory === item.id}
            onSelectCategory={onSelectCategory}
          />
        ))}
      </div>
    </div>
  );
}

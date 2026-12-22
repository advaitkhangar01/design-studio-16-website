"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { MOTION_CONFIG } from "@/lib/motion/config";

export interface CategoryFilterOption {
  id: string;
  label: string;
  shortLabel?: string;
  count: number;
  isArchive?: boolean;
}

interface ProjectCategoryFilterProps {
  options: CategoryFilterOption[];
  selectedFilter: string;
  onSelect: (id: string) => void;
  totalLabel: string;
  totalCount: number;
  archiveOption?: CategoryFilterOption;
}

export function ProjectCategoryFilter({
  options,
  selectedFilter,
  onSelect,
  totalLabel,
  totalCount,
  archiveOption,
}: ProjectCategoryFilterProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectedLabel = (() => {
    if (selectedFilter === "all") return `${totalLabel} (${totalCount})`;
    if (archiveOption && selectedFilter === archiveOption.id) {
      return `${archiveOption.label} (${archiveOption.count})`;
    }
    const found = options.find((opt) => opt.id === selectedFilter);
    return found ? `${found.id} · ${found.label} (${found.count})` : totalLabel;
  })();

  const handleSelect = (id: string) => {
    onSelect(id);
    setMobileOpen(false);
  };

  const allActive = selectedFilter === "all";
  const archiveActive = Boolean(
    archiveOption && selectedFilter === archiveOption.id
  );

  return (
    <div className="border-y border-[#B9B5AF]/55 py-4">
      {/* Mobile compact selector */}
      <div className="md:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-category-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex flex-1 items-center justify-between border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-[#0B0B0D]"
          >
            <span className="truncate pr-2">{selectedLabel}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {selectedFilter !== "all" && (
            <button
              type="button"
              onClick={() => handleSelect("all")}
              aria-label="Reset category filter"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-[#B9B5AF] bg-[#FFFFFF] text-[#0B0B0D]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {mobileOpen && (
          <div
            id="mobile-category-panel"
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#E8E2D8] pt-3 sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={allActive}
              onClick={() => handleSelect("all")}
              className={`flex items-center justify-between border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                allActive
                  ? "border-[#0B0B0D] bg-[#0B0B0D] text-[#FFFFFF]"
                  : "border-[#B9B5AF]/60 bg-[#FFFFFF] text-[#242424]"
              }`}
            >
              <span className="truncate pr-2">{totalLabel}</span>
              <span className="shrink-0 tabular-nums opacity-75">
                {String(totalCount).padStart(2, "0")}
              </span>
            </button>

            {options.map((cat) => {
              const active = selectedFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelect(cat.id)}
                  className={`flex items-center justify-between border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "border-[#DF6A34] bg-[#DF6A34] text-[#FFFFFF]"
                      : "border-[#B9B5AF]/60 bg-[#FFFFFF] text-[#242424]"
                  }`}
                >
                  <span className="truncate pr-2">{cat.label}</span>
                  <span className="shrink-0 tabular-nums opacity-75">
                    {String(cat.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}

            {archiveOption && (
              <button
                type="button"
                role="tab"
                aria-selected={archiveActive}
                onClick={() => handleSelect(archiveOption.id)}
                className={`flex items-center justify-between border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  archiveActive
                    ? "border-[#0B0B0D] bg-[#0B0B0D] text-[#FFFFFF]"
                    : "border-[#B9B5AF]/75 bg-[#E8E2D8]/65 text-[#242424]"
                }`}
              >
                <span className="truncate pr-2">{archiveOption.label}</span>
                <span className="shrink-0 tabular-nums opacity-75">
                  {String(archiveOption.count).padStart(2, "0")}
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Desktop balanced tile grid */}
      <div className="hidden md:block">
        <div className="mb-2.5 flex min-h-[20px] items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#77736E]">
            Project Index
          </span>

          {selectedFilter !== "all" && (
            <button
              type="button"
              onClick={() => handleSelect("all")}
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="grid grid-cols-3 gap-2 lg:grid-cols-4 lg:gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={allActive}
            onClick={() => handleSelect("all")}
            className={`relative flex items-center justify-between gap-2 overflow-hidden border px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.07em] transition-colors duration-200 ${
              allActive
                ? "border-[#0B0B0D] text-[#FFFFFF]"
                : "border-[#B9B5AF]/65 bg-[#FFFFFF]/80 text-[#242424] hover:border-[#0B0B0D] hover:bg-[#FFFFFF]"
            }`}
          >
            {allActive && (
              <motion.span
                layoutId="ds16-filter-active-tile"
                aria-hidden="true"
                className="absolute inset-0 bg-[#0B0B0D]"
                transition={{
                  duration: MOTION_CONFIG.duration.fast,
                  ease: MOTION_CONFIG.ease.architectural,
                }}
              />
            )}
            <span className="relative z-10 truncate font-medium">
              {totalLabel}
            </span>
            <span
              className={`relative z-10 shrink-0 text-[10px] tabular-nums ${
                allActive ? "text-[#FFFFFF]/75" : "text-[#77736E]"
              }`}
            >
              {String(totalCount).padStart(2, "0")}
            </span>
          </button>

          {options.map((cat) => {
            const active = selectedFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(cat.id)}
                className={`relative flex items-center justify-between gap-2 overflow-hidden border px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.07em] transition-colors duration-200 ${
                  active
                    ? "border-[#DF6A34] text-[#FFFFFF]"
                    : "border-[#B9B5AF]/65 bg-[#FFFFFF]/80 text-[#242424] hover:border-[#0B0B0D] hover:bg-[#FFFFFF]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ds16-filter-active-tile"
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#DF6A34]"
                    transition={{
                      duration: MOTION_CONFIG.duration.fast,
                      ease: MOTION_CONFIG.ease.architectural,
                    }}
                  />
                )}
                <span className="relative z-10 truncate">{cat.label}</span>
                <span
                  className={`relative z-10 shrink-0 text-[10px] tabular-nums ${
                    active ? "text-[#FFFFFF]/85" : "text-[#77736E]"
                  }`}
                >
                  {String(cat.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}

          {archiveOption && (
            <button
              type="button"
              role="tab"
              aria-selected={archiveActive}
              onClick={() => handleSelect(archiveOption.id)}
              className={`relative flex items-center justify-between gap-2 overflow-hidden border px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.07em] transition-colors duration-200 ${
                archiveActive
                  ? "border-[#0B0B0D] text-[#FFFFFF]"
                  : "border-[#B9B5AF]/75 bg-[#E8E2D8]/55 text-[#242424] hover:border-[#0B0B0D] hover:bg-[#E8E2D8]/85"
              }`}
            >
              {archiveActive && (
                <motion.span
                  layoutId="ds16-filter-active-tile"
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0B0B0D]"
                  transition={{
                    duration: MOTION_CONFIG.duration.fast,
                    ease: MOTION_CONFIG.ease.architectural,
                  }}
                />
              )}
              <span className="relative z-10 truncate font-medium">
                {archiveOption.label}
              </span>
              <span
                className={`relative z-10 shrink-0 text-[10px] tabular-nums ${
                  archiveActive ? "text-[#FFFFFF]/75" : "text-[#77736E]"
                }`}
              >
                {String(archiveOption.count).padStart(2, "0")}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

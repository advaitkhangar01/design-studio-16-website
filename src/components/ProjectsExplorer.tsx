"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { MOTION_CONFIG } from "@/lib/motion/config";
import {
  DS16_PROJECTS,
  LEGACY_PROJECTS,
  PROJECT_CATEGORIES,
} from "@/data/projects";
import { PROJECT_CATEGORY_INDEX } from "@/data/projectCategoryIndex";
import {
  ProjectCategoryFilter,
  type CategoryFilterOption,
} from "@/components/portfolio/ProjectCategoryFilter";
import { ProjectCategoryIndex } from "@/components/portfolio/ProjectCategoryIndex";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { trackEvent } from "@/lib/analytics";

interface ProjectsExplorerProps {
  initialCategory?: string;
}

export function ProjectsExplorer({
  initialCategory = "all",
}: ProjectsExplorerProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>(initialCategory);
  const listingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedFilter(initialCategory);
  }, [initialCategory]);

  const availableCategories = useMemo<CategoryFilterOption[]>(() => {
    const counts = new Map<string, number>();
    for (const p of DS16_PROJECTS) {
      if (p.categoryId) {
        counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
      }
    }
    return Object.entries(PROJECT_CATEGORIES)
      .filter(([id]) => (counts.get(id) ?? 0) > 0)
      .map(([id, name]) => ({
        id,
        label: name,
        count: counts.get(id) ?? 0,
      }));
  }, []);

  const archiveOption: CategoryFilterOption = useMemo(
    () => ({
      id: "legacy",
      label: "Archive Collections",
      count: LEGACY_PROJECTS.length,
      isArchive: true,
    }),
    []
  );

  const isArchiveView = selectedFilter === "legacy";

  const activeIndexCategory = useMemo(
    () => PROJECT_CATEGORY_INDEX.find((c) => c.id === selectedFilter) ?? null,
    [selectedFilter]
  );

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "all") return DS16_PROJECTS;
    if (selectedFilter === "legacy") return LEGACY_PROJECTS;
    return DS16_PROJECTS.filter((p) => p.categoryId === selectedFilter);
  }, [selectedFilter]);

  const syncUrl = (id: string) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (id === "all") {
      url.searchParams.delete("category");
      url.hash = "";
    } else {
      url.searchParams.set("category", id);
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };

  const handleFilterChange = (id: string) => {
    setSelectedFilter(id);
    syncUrl(id);
    trackEvent("project_filter", id);
  };

  const handleIndexSelect = (id: string) => {
    setSelectedFilter(id);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("category", id);
      url.hash = "project-listings";
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    trackEvent("project_filter", id);
    listingsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <ProjectCategoryIndex
        selectedCategory={selectedFilter}
        onSelectCategory={handleIndexSelect}
      />

      <div
        id="project-listings"
        ref={listingsRef}
        className="scroll-mt-24 border-t border-[#B9B5AF]/45 pt-10 md:pt-14"
      >
        {activeIndexCategory && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-l-2 border-[#DF6A34] bg-[#FFFFFF]/75 px-4 py-3 sm:px-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#242424]">
              <span className="text-[#DF6A34] tabular-nums">
                {activeIndexCategory.number}
              </span>
              <span className="mx-2 text-[#B9B5AF]">/</span>
              <span className="font-medium text-[#0B0B0D]">
                {activeIndexCategory.label}
              </span>
              <span className="ml-2 text-[#77736E] tabular-nums">
                ({filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "project" : "projects"})
              </span>
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>View All Projects</span>
            </button>
          </div>
        )}

        <ProjectCategoryFilter
          options={availableCategories}
          selectedFilter={selectedFilter}
          onSelect={handleFilterChange}
          totalLabel="All Projects"
          totalCount={DS16_PROJECTS.length}
          archiveOption={archiveOption}
        />

        {isArchiveView && (
          <div className="mt-6 border-l-2 border-[#77736E] bg-[#E8E2D8]/60 px-5 py-3.5 text-sm text-[#242424]">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#77736E]">
              Archive Collections —{" "}
            </span>
            Preserved legacy studio directories retained with original folder
            identifiers and uncropped imagery pending full metadata verification.
          </div>
        )}

        <motion.div
          key={selectedFilter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: MOTION_CONFIG.duration.fast,
            ease: MOTION_CONFIG.ease.architectural,
          }}
          className="mt-8 md:mt-12"
        >
          <ProjectGrid
            projects={filteredProjects}
            enableEditorialHighlights={selectedFilter === "all"}
            showAssetCount
            showStatus={!isArchiveView}
            prioritizeFirstRow
          />
        </motion.div>
      </div>
    </div>
  );
}

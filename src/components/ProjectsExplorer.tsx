"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { MOTION_CONFIG } from "@/lib/motion/config";
import { DS16_PROJECTS, LEGACY_PROJECTS } from "@/data/projects";
import { PROJECT_CATEGORY_INDEX } from "@/data/projectCategoryIndex";
import { ProjectCategoryIndex } from "@/components/portfolio/ProjectCategoryIndex";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { trackEvent } from "@/lib/analytics";

interface ProjectsExplorerProps {
  initialCategory?: string;
}

/**
 * Two-state Projects page explorer:
 *
 * - State A (no active category / "all"): Displays the symmetrical 12-category
 *   photographic Project Index without a duplicate unfiltered project grid below.
 * - State B (selected category "01"–"12" or "legacy"): Displays only the
 *   selected category's header, count, filtered projects, and a clear
 *   "Back to Project Index" control.
 *
 * Navigation uses Next.js App Router query parameters (`/projects?category=XX`)
 * so direct links, page refresh, and browser back/forward navigation work natively.
 */
export function ProjectsExplorer({
  initialCategory = "all",
}: ProjectsExplorerProps) {
  const router = useRouter();
  const resultsTopRef = useRef<HTMLDivElement>(null);

  const validCategoryId = useMemo(() => {
    if (initialCategory === "legacy") return "legacy";
    const found = PROJECT_CATEGORY_INDEX.find((c) => c.id === initialCategory);
    return found ? found.id : null;
  }, [initialCategory]);

  const activeCategory = useMemo(
    () => PROJECT_CATEGORY_INDEX.find((c) => c.id === validCategoryId) ?? null,
    [validCategoryId]
  );

  const isArchiveView = validCategoryId === "legacy";

  const filteredProjects = useMemo(() => {
    if (!validCategoryId) return [];
    if (validCategoryId === "legacy") return LEGACY_PROJECTS;
    return DS16_PROJECTS.filter((p) => p.categoryId === validCategoryId);
  }, [validCategoryId]);

  useEffect(() => {
    if (validCategoryId && resultsTopRef.current) {
      resultsTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [validCategoryId]);

  const handleSelectCategory = (id: string) => {
    trackEvent("project_filter", id);
    router.push(`/projects?category=${encodeURIComponent(id)}`, { scroll: false });
  };

  const handleBackToIndex = () => {
    router.push("/projects", { scroll: true });
  };

  // State A — Project Index (no unfiltered project listing below)
  if (!validCategoryId) {
    return (
      <ProjectCategoryIndex
        onSelectCategory={handleSelectCategory}
        archiveCount={LEGACY_PROJECTS.length}
      />
    );
  }

  // State B — Category Projects
  const headingNumber = isArchiveView ? "ARCHIVE" : activeCategory?.number ?? "";
  const headingTitle = isArchiveView
    ? "Archive Collections"
    : activeCategory?.label ?? "";

  return (
    <div ref={resultsTopRef} id="category-projects" className="scroll-mt-24 pt-2">
      <div className="border-b border-[#B9B5AF]/55 pb-6 md:pb-8">
        <button
          type="button"
          onClick={handleBackToIndex}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Project Index</span>
        </button>

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DF6A34] tabular-nums">
              {isArchiveView ? "LEGACY DIRECTORY" : `CATEGORY ${headingNumber}`}
            </p>
            <h2 className="font-display mt-1.5 text-[clamp(2rem,4vw,3.25rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D]">
              {headingTitle}
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#77736E] tabular-nums">
            {String(filteredProjects.length).padStart(2, "0")}{" "}
            {filteredProjects.length === 1 ? "Project" : "Projects"}
          </p>
        </div>

        {isArchiveView && (
          <div className="mt-5 border-l-2 border-[#77736E] bg-[#E8E2D8]/60 px-5 py-3.5 text-sm text-[#242424]">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#77736E]">
              Archive Collections —{" "}
            </span>
            Preserved legacy studio directories retained with original folder
            identifiers and uncropped imagery pending full metadata verification.
          </div>
        )}
      </div>

      <motion.div
        key={validCategoryId}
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
          enableEditorialHighlights={false}
          showAssetCount
          showStatus={!isArchiveView}
          prioritizeFirstRow
        />
      </motion.div>

      <div className="mt-12 flex justify-center border-t border-[#B9B5AF]/45 pt-8 md:mt-16">
        <button
          type="button"
          onClick={handleBackToIndex}
          className="inline-flex items-center gap-2 border border-[#0B0B0D] bg-transparent px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:bg-[#DF6A34] hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Project Index</span>
        </button>
      </div>
    </div>
  );
}

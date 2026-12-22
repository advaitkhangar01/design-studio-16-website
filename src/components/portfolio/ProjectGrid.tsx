"use client";

import type { ProjectRecord } from "@/data/projects";
import {
  buildBalancedPortfolioRows,
  getProjectAspectRatio,
  type BalancedRow,
} from "@/data/portfolioLayout";
import { EditorialProjectCard } from "@/components/portfolio/EditorialProjectCard";
import { FeaturedProject } from "@/components/portfolio/FeaturedProject";

interface ProjectGridProps {
  projects: ProjectRecord[];
  enableEditorialHighlights?: boolean;
  showAssetCount?: boolean;
  showStatus?: boolean;
  prioritizeFirstRow?: boolean;
}

/**
 * Renders an intelligently balanced editorial project grid.
 *
 * Uses proportional flex-grow weights derived directly from each photograph's
 * intrinsic width / height ratio so that images placed side-by-side share the
 * exact same rendered height — zero cropping, zero stretching, zero dead gaps.
 */
export function ProjectGrid({
  projects,
  enableEditorialHighlights = true,
  showAssetCount = true,
  showStatus = true,
  prioritizeFirstRow = false,
}: ProjectGridProps) {
  const rows = buildBalancedPortfolioRows(projects, {
    enableEditorialHighlights,
  });

  if (rows.length === 0) {
    return (
      <div className="border border-[#B9B5AF] bg-[#FFFFFF] px-8 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#77736E]">
          No projects match this filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-12 md:space-y-16 lg:space-y-20">
      {rows.map((row: BalancedRow, rowIdx: number) => {
        const isPriorityRow = prioritizeFirstRow && rowIdx === 0;

        if (row.layout === "full-width" && row.projects[0]) {
          return (
            <FeaturedProject
              key={row.id}
              project={row.projects[0]}
              layout="stacked"
              priority={isPriorityRow}
              showAssetCount={showAssetCount}
            />
          );
        }

        if (row.layout === "split-lead" && row.projects[0]) {
          return (
            <FeaturedProject
              key={row.id}
              project={row.projects[0]}
              layout="split"
              reverse={rowIdx % 2 === 1}
              priority={isPriorityRow}
              showAssetCount={showAssetCount}
            />
          );
        }

        // Balanced proportional row (pair or triptych)
        // On mobile: single column (or clean 2-col on tablet for portraits)
        // On desktop: flex row where flex-grow = intrinsic aspectRatio -> equal image heights!
        return (
          <div
            key={row.id}
            className={
              row.layout === "triptych"
                ? "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:flex lg:flex-row lg:items-start lg:gap-7"
                : "flex flex-col gap-10 md:flex-row md:items-start md:gap-7"
            }
          >
            {row.projects.map((project, itemIdx) => {
              const ratio = getProjectAspectRatio(project);
              // Clamp extreme weight spread subtly only for text container readability
              // while keeping exact natural image proportions untouched inside.
              const flexWeight = Math.max(0.45, Math.min(2.6, ratio));

              return (
                <div
                  key={project.slug}
                  style={{ flexGrow: flexWeight, flexBasis: 0 }}
                  className="min-w-0 w-full"
                >
                  <EditorialProjectCard
                    project={project}
                    priority={isPriorityRow && itemIdx < 2}
                    showStatus={showStatus}
                    showAssetCount={showAssetCount}
                    titleSize={row.layout === "triptych" ? "compact" : "default"}
                  />
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import type { ProjectRecord } from "@/data/projects";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { FeaturedProject } from "@/components/portfolio/FeaturedProject";

interface OngoingProjectGroupProps {
  index: string;
  status: string;
  projects: ProjectRecord[];
  featureFirst?: boolean;
  priorityFirst?: boolean;
}

export function OngoingProjectGroup({
  index,
  status,
  projects,
  featureFirst = false,
  priorityFirst = false,
}: OngoingProjectGroupProps) {
  if (projects.length === 0) return null;

  const lead = featureFirst ? projects[0] : null;
  const rest = featureFirst ? projects.slice(1) : projects;

  return (
    <section
      id={status.toLowerCase().replace(/\s+/g, "-")}
      className="scroll-mt-24 border-t border-[#B9B5AF]/55 pt-10 md:pt-14"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end md:mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]">
            {index} / Active Status
          </p>
          <h2 className="font-display mt-1.5 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold uppercase leading-[1] text-[#0B0B0D]">
            {status}
          </h2>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
          {String(projects.length).padStart(2, "0")}{" "}
          {projects.length === 1 ? "Commission" : "Commissions"}
        </p>
      </div>

      {lead && (
        <div className="mb-12">
          <FeaturedProject
            project={lead}
            layout="split"
            priority={priorityFirst}
            showAssetCount
            showFolderPath
          />
        </div>
      )}

      {rest.length > 0 && (
        <ProjectGrid
          projects={rest}
          enableEditorialHighlights={false}
          showAssetCount
          showStatus
          prioritizeFirstRow={priorityFirst && !lead}
        />
      )}
    </section>
  );
}

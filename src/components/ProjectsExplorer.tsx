"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ALL_PROJECTS,
  DS16_PROJECTS,
  LEGACY_PROJECTS,
  PROJECT_CATEGORIES,
  toAssetUrl,
} from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { trackEvent } from "@/lib/analytics";

interface ProjectsExplorerProps {
  initialCategory?: string;
}

export function ProjectsExplorer({ initialCategory = "all" }: ProjectsExplorerProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>(initialCategory);

  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of DS16_PROJECTS) {
      if (p.categoryId) {
        counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
      }
    }
    return Object.entries(PROJECT_CATEGORIES)
      .filter(([id]) => (counts.get(id) ?? 0) > 0)
      .map(([id, name]) => ({ id, name, count: counts.get(id) ?? 0 }));
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "all") return DS16_PROJECTS;
    if (selectedFilter === "legacy") return LEGACY_PROJECTS;
    if (selectedFilter === "all-collections") return ALL_PROJECTS;
    return DS16_PROJECTS.filter((p) => p.categoryId === selectedFilter);
  }, [selectedFilter]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 border-b border-[#B9B5AF] pb-6"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedFilter === "all"}
          onClick={() => setSelectedFilter("all")}
          className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
            selectedFilter === "all"
              ? "bg-[#0B0B0D] text-[#FFFFFF]"
              : "border border-[#B9B5AF] bg-[#FFFFFF] text-[#242424] hover:border-[#0B0B0D]"
          }`}
        >
          DS16 Portfolio ({DS16_PROJECTS.length})
        </button>

        {availableCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedFilter === cat.id}
            onClick={() => setSelectedFilter(cat.id)}
            className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
              selectedFilter === cat.id
                ? "bg-[#DF6A34] text-[#FFFFFF]"
                : "border border-[#B9B5AF] bg-[#FFFFFF] text-[#242424] hover:border-[#0B0B0D]"
            }`}
          >
            {cat.id} · {cat.name} ({cat.count})
          </button>
        ))}

        <button
          type="button"
          role="tab"
          aria-selected={selectedFilter === "legacy"}
          onClick={() => setSelectedFilter("legacy")}
          className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
            selectedFilter === "legacy"
              ? "bg-[#0B0B0D] text-[#FFFFFF]"
              : "border border-[#B9B5AF] bg-[#E8E2D8] text-[#242424] hover:border-[#0B0B0D]"
          }`}
        >
          Archive Collections ({LEGACY_PROJECTS.length})
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
        {filteredProjects.map((project, idx) => {
          const spanClass =
            idx % 4 === 0
              ? "md:col-span-7"
              : idx % 4 === 1
                ? "md:col-span-5"
                : "md:col-span-6";

          return (
            <article key={project.slug} className={spanClass}>
              <Link
                href={`/projects/${project.slug}`}
                onClick={() => trackEvent("project_visit", project.slug)}
                className="group block border border-[#B9B5AF] bg-[#FFFFFF] p-3 transition-colors duration-200 hover:border-[#DF6A34]"
              >
                {project.coverImage ? (
                  <div className="bg-[#F4F1EB] p-1.5">
                    <UncroppedMedia
                      src={toAssetUrl(project.coverImage.path)}
                      alt={`${project.title} — ${project.categoryName}`}
                      dimensions={project.coverImage.dimensions}
                    />
                  </div>
                ) : (
                  <div className="flex min-h-[180px] items-center justify-center bg-[#E8E2D8] p-6 font-mono text-xs text-[#77736E]">
                    Media folder {project.folderPath} ({project.mediaFiles.length}{" "}
                    files)
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-start justify-between gap-3 px-1 pb-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#77736E]">
                      <span>{project.folderId}</span>
                      <span>·</span>
                      <span>{project.categoryName}</span>
                      {project.status && (
                        <>
                          <span>·</span>
                          <span className="text-[#DF6A34]">{project.status}</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display mt-1.5 text-2xl font-semibold uppercase text-[#0B0B0D] transition-colors group-hover:text-[#DF6A34] sm:text-3xl">
                      {project.title}
                    </h2>
                    {project.location && (
                      <p className="font-mono mt-1 text-xs text-[#77736E]">
                        {project.location}
                      </p>
                    )}
                    {project.verificationStatus === "requires-verification" && (
                      <p className="font-mono mt-1.5 text-[11px] uppercase tracking-[0.06em] text-[#77736E]">
                        Metadata pending verification
                      </p>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] text-[#0B0B0D] group-hover:text-[#DF6A34]">
                    {project.mediaFiles.length} Files
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

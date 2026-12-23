"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { toAssetUrl, type ProjectRecord } from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { ProjectMetadata } from "@/components/portfolio/ProjectMetadata";
import { trackEvent } from "@/lib/analytics";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface EditorialProjectCardProps {
  project: ProjectRecord;
  priority?: boolean;
  showStatus?: boolean;
  showAssetCount?: boolean;
  titleSize?: "default" | "compact" | "large";
  className?: string;
}

export function EditorialProjectCard({
  project,
  priority = false,
  showStatus = true,
  showAssetCount = false,
  titleSize = "default",
  className = "",
}: EditorialProjectCardProps) {
  const titleClass =
    titleSize === "large"
      ? "text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.02]"
      : titleSize === "compact"
        ? "text-[clamp(1.375rem,2vw,1.875rem)] leading-[1.06]"
        : "text-[clamp(1.5rem,2.3vw,2.15rem)] leading-[1.05]";

  const isLegacy = project.collectionType === "legacy";

  return (
    <motion.article
      initial={{ opacity: 0.92, y: MOTION_CONFIG.distance.body }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{
        duration: MOTION_CONFIG.duration.base,
        ease: MOTION_CONFIG.ease.architectural,
      }}
      className={`flex flex-col ${className}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        onClick={() => trackEvent("project_visit", project.slug)}
        className="group flex flex-col focus-visible:outline-[#DF6A34]"
      >
        <div className="project-media-wrapper border-b border-[#B9B5AF]/45 transition-colors duration-200 group-hover:border-[#DF6A34]">
          {project.coverImage ? (
            <UncroppedMedia
              src={toAssetUrl(project.coverImage.path)}
              alt={`${project.title} — ${project.categoryName}${
                project.location ? `, ${project.location}` : ""
              }`}
              dimensions={project.coverImage.dimensions}
              priority={priority}
            />
          ) : (
            <div className="flex min-h-[180px] items-center justify-center bg-[#E8E2D8] px-6 py-12 font-mono text-xs uppercase tracking-[0.08em] text-[#77736E]">
              {project.folderPath} · {project.mediaFiles.length} Files
            </div>
          )}
        </div>

        <div className="mt-3.5 flex flex-col gap-1.5 border-t border-transparent pt-0.5">
          <div className="flex items-start justify-between gap-4">
            <ProjectMetadata
              project={project}
              showStatus={showStatus && !isLegacy}
              showAssetCount={showAssetCount}
            />
            <ArrowUpRight
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#77736E] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DF6A34]"
            />
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3
              className={`font-display font-bold uppercase text-[#0B0B0D] transition-colors duration-200 group-hover:text-[#DF6A34] ${titleClass}`}
            >
              <span className="ds16-link-underline">{project.title}</span>
            </h3>

            {project.location && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                <MapPin aria-hidden="true" className="h-3 w-3 text-[#DF6A34]" />
                {project.location}
              </span>
            )}
          </div>

          {project.verificationStatus === "requires-verification" && (
            <p className="font-mono mt-0.5 text-[10px] uppercase tracking-[0.08em] text-[#77736E]">
              {isLegacy
                ? `Archive folder: ${project.folderPath}`
                : "Metadata pending verification"}
            </p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

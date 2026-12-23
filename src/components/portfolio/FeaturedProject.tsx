"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { toAssetUrl, type ProjectRecord } from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { ProjectMetadata } from "@/components/portfolio/ProjectMetadata";
import { trackEvent } from "@/lib/analytics";
import { MOTION_CONFIG } from "@/lib/motion/config";

interface FeaturedProjectProps {
  project: ProjectRecord;
  label?: string;
  layout?: "stacked" | "split";
  reverse?: boolean;
  priority?: boolean;
  showAssetCount?: boolean;
  showFolderPath?: boolean;
}

export function FeaturedProject({
  project,
  label,
  layout = "stacked",
  reverse = false,
  priority = false,
  showAssetCount = false,
  showFolderPath = false,
}: FeaturedProjectProps) {
  if (layout === "split") {
    return (
      <motion.article
        initial={{ opacity: 0.92, y: MOTION_CONFIG.distance.body }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={MOTION_CONFIG.viewport}
        transition={{
          duration: MOTION_CONFIG.duration.base,
          ease: MOTION_CONFIG.ease.architectural,
        }}
        className="border-y border-[#B9B5AF]/50 py-8 md:py-12"
      >
        <Link
          href={`/projects/${project.slug}`}
          onClick={() => trackEvent("project_visit", project.slug)}
          className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div
            className={`lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`}
          >
            <div className="project-media-wrapper">
              {project.coverImage && (
                <UncroppedMedia
                  src={toAssetUrl(project.coverImage.path)}
                  alt={`${project.title} — ${project.categoryName}${
                    project.location ? `, ${project.location}` : ""
                  }`}
                  dimensions={project.coverImage.dimensions}
                  priority={priority}
                />
              )}
            </div>
          </div>

          <div
            className={`flex flex-col justify-between gap-6 lg:col-span-5 ${
              reverse ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
            }`}
          >
            <div>
              {label && (
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]">
                  {label}
                </p>
              )}

              <ProjectMetadata
                project={project}
                showAssetCount={showAssetCount}
                className={label ? "mt-4" : ""}
              />

              <h3 className="font-display mt-3 text-[clamp(2.1rem,3.8vw,3.5rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D] transition-colors duration-200 group-hover:text-[#DF6A34]">
                <span className="ds16-link-underline">{project.title}</span>
              </h3>

              {project.location && (
                <p className="font-mono mt-3 text-xs uppercase tracking-[0.1em] text-[#77736E]">
                  {project.location}
                </p>
              )}

              {showFolderPath && (
                <p className="font-mono mt-2 text-[11px] text-[#77736E]">
                  Directory: {project.folderPath}
                </p>
              )}
            </div>

            <div className="inline-flex items-center gap-2 border-b border-[#0B0B0D] pb-1.5 self-start font-mono text-xs uppercase tracking-[0.1em] text-[#0B0B0D] transition-colors duration-200 group-hover:border-[#DF6A34] group-hover:text-[#DF6A34]">
              <span>View Project</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  // Default: monumental full-width stacked editorial showcase
  return (
    <motion.article
      initial={{ opacity: 0.92, y: MOTION_CONFIG.distance.image }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{
        duration: MOTION_CONFIG.duration.slow,
        ease: MOTION_CONFIG.ease.editorial,
      }}
    >
      <Link
        href={`/projects/${project.slug}`}
        onClick={() => trackEvent("project_visit", project.slug)}
        className="group block focus-visible:outline-[#DF6A34]"
      >
        <div className="project-media-wrapper">
          {project.coverImage && (
            <UncroppedMedia
              src={toAssetUrl(project.coverImage.path)}
              alt={`${project.title} — ${project.categoryName}${
                project.location ? `, ${project.location}` : ""
              }`}
              dimensions={project.coverImage.dimensions}
              priority={priority}
            />
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 border-b border-[#B9B5AF]/55 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            {label && (
              <p className="font-mono mb-2 text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]">
                {label}
              </p>
            )}
            <ProjectMetadata
              project={project}
              showAssetCount={showAssetCount}
            />
            <h3 className="font-display mt-2 text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D] transition-colors duration-200 group-hover:text-[#DF6A34]">
              <span className="ds16-link-underline">{project.title}</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:flex-col md:items-end md:gap-2">
            {project.location && (
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                {project.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#0B0B0D] transition-colors duration-200 group-hover:text-[#DF6A34]">
              <span>Explore Project</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

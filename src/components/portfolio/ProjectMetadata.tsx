import { Images, MapPin } from "lucide-react";
import type { ProjectRecord } from "@/data/projects";

interface ProjectMetadataProps {
  project: ProjectRecord;
  showStatus?: boolean;
  showAssetCount?: boolean;
  variant?: "compact" | "detailed";
  className?: string;
}

export function ProjectMetadata({
  project,
  showStatus = true,
  showAssetCount = false,
  variant = "compact",
  className = "",
}: ProjectMetadataProps) {
  const isOngoing =
    project.status === "Under Construction" ||
    project.status === "Under Sanction" ||
    project.status === "Under Designing" ||
    project.status === "Ongoing";

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#77736E] ${className}`}
    >
      <span className="text-[#0B0B0D]/80">{project.folderId}</span>
      <span aria-hidden="true" className="text-[#B9B5AF]">
        /
      </span>
      <span>{project.categoryName}</span>

      {showStatus && project.status && (
        <>
          <span aria-hidden="true" className="text-[#B9B5AF]">
            /
          </span>
          <span
            className={
              isOngoing
                ? "font-medium text-[#DF6A34]"
                : "text-[#77736E]"
            }
          >
            {project.status}
          </span>
        </>
      )}

      {showAssetCount && (
        <>
          <span aria-hidden="true" className="text-[#B9B5AF]">
            /
          </span>
          <span className="inline-flex items-center gap-1">
            <Images aria-hidden="true" className="h-3 w-3 text-[#77736E]" />
            {project.mediaFiles.length}{" "}
            {project.mediaFiles.length === 1 ? "Asset" : "Assets"}
          </span>
        </>
      )}

      {variant === "detailed" && project.location && (
        <>
          <span aria-hidden="true" className="text-[#B9B5AF]">
            /
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin aria-hidden="true" className="h-3 w-3 text-[#DF6A34]" />
            {project.location}
          </span>
        </>
      )}
    </div>
  );
}

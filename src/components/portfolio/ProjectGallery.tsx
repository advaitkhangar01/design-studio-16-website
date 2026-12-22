"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  isVideoFile,
  toAssetUrl,
  type AssetFile,
} from "@/data/projects";
import {
  getAspectRatio,
  getMediaOrientation,
} from "@/data/portfolioLayout";
import { UncroppedMedia } from "@/components/UncroppedMedia";

interface ProjectGalleryProps {
  projectTitle: string;
  mediaFiles: AssetFile[];
}

interface GalleryRow {
  id: string;
  items: { file: AssetFile; originalIndex: number }[];
}

/**
 * Arranges project gallery media into balanced proportional rows while
 * strictly preserving every photograph's original aspect ratio (zero cropping).
 */
function buildGalleryRows(files: AssetFile[]): GalleryRow[] {
  const rows: GalleryRow[] = [];
  const indexed = files.map((file, originalIndex) => ({ file, originalIndex }));
  let i = 0;

  while (i < indexed.length) {
    const current = indexed[i];

    // Videos and the first lead image always span full width
    if (isVideoFile(current.file) || i === 0) {
      rows.push({ id: `row-${current.originalIndex}`, items: [current] });
      i += 1;
      continue;
    }

    const orient = getMediaOrientation(current.file.dimensions);

    // Panoramic images showcase full-width
    if (orient === "panoramic") {
      rows.push({ id: `row-${current.originalIndex}`, items: [current] });
      i += 1;
      continue;
    }

    // Try pairing consecutive compatible images (portrait+portrait or landscape+landscape/square)
    const next = indexed[i + 1];
    if (next && !isVideoFile(next.file)) {
      const nextOrient = getMediaOrientation(next.file.dimensions);
      const compatible =
        (orient === "portrait" && nextOrient === "portrait") ||
        ((orient === "landscape" || orient === "square") &&
          (nextOrient === "landscape" || nextOrient === "square"));

      if (compatible) {
        rows.push({
          id: `row-${current.originalIndex}-${next.originalIndex}`,
          items: [current, next],
        });
        i += 2;
        continue;
      }
    }

    rows.push({ id: `row-${current.originalIndex}`, items: [current] });
    i += 1;
  }

  return rows;
}

export function ProjectGallery({
  projectTitle,
  mediaFiles,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const rows = useMemo(() => buildGalleryRows(mediaFiles), [mediaFiles]);

  const imageIndices = useMemo(
    () =>
      mediaFiles
        .map((file, idx) => (!isVideoFile(file) ? idx : -1))
        .filter((idx) => idx !== -1),
    [mediaFiles]
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        const pos = imageIndices.indexOf(activeIndex);
        if (pos !== -1) {
          setActiveIndex(imageIndices[(pos + 1) % imageIndices.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const pos = imageIndices.indexOf(activeIndex);
        if (pos !== -1) {
          setActiveIndex(
            imageIndices[(pos - 1 + imageIndices.length) % imageIndices.length]
          );
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, imageIndices]);

  const activeFile = activeIndex !== null ? mediaFiles[activeIndex] : null;
  const activeImagePos =
    activeIndex !== null ? imageIndices.indexOf(activeIndex) : -1;

  // Preload adjacent lightbox images for instant arrow navigation
  useEffect(() => {
    if (activeImagePos === -1 || imageIndices.length <= 1) return;
    const prevIdx =
      imageIndices[(activeImagePos - 1 + imageIndices.length) % imageIndices.length];
    const nextIdx = imageIndices[(activeImagePos + 1) % imageIndices.length];
    for (const idx of [prevIdx, nextIdx]) {
      const file = mediaFiles[idx];
      if (!file) continue;
      const img = new window.Image();
      img.decoding = "async";
      img.src = toAssetUrl(file.path);
    }
  }, [activeImagePos, imageIndices, mediaFiles]);

  return (
    <>
      <div className="space-y-8 md:space-y-12">
        {rows.map((row) => {
          const isPair = row.items.length === 2;
          return (
            <div
              key={row.id}
              className={
                isPair
                  ? "flex flex-col gap-8 md:flex-row md:items-start md:gap-7"
                  : "block"
              }
            >
              {row.items.map(({ file, originalIndex }) => {
                const video = isVideoFile(file);
                const ratio = getAspectRatio(file.dimensions);
                const flexWeight = Math.max(0.45, Math.min(2.6, ratio));

                return (
                  <figure
                    key={file.sha256 + file.path}
                    style={
                      isPair
                        ? { flexGrow: flexWeight, flexBasis: 0 }
                        : undefined
                    }
                    className="min-w-0 w-full"
                  >
                    {video ? (
                      <div className="project-media-wrapper ds16-media-mat p-2 sm:p-3">
                        <UncroppedMedia
                          src={toAssetUrl(file.path)}
                          alt={`${projectTitle} — Media ${originalIndex + 1} (${file.filename})`}
                          dimensions={file.dimensions}
                          priority={originalIndex === 0}
                          isVideo
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(originalIndex)}
                        aria-label={`Open ${projectTitle} image ${originalIndex + 1} in fullscreen`}
                        className="group ds16-media-mat block w-full cursor-zoom-in p-2 text-left transition-colors duration-200 hover:border-[#DF6A34] sm:p-3"
                      >
                        <UncroppedMedia
                          src={toAssetUrl(file.path)}
                          alt={`${projectTitle} — Media ${originalIndex + 1} (${file.filename})`}
                          dimensions={file.dimensions}
                          priority={originalIndex === 0}
                        />
                      </button>
                    )}

                    <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5 font-mono text-[11px] text-[#77736E]">
                      <span>
                        {String(originalIndex + 1).padStart(2, "0")} /{" "}
                        {file.filename}
                      </span>
                      <span>
                        {file.dimensions
                          ? `${file.dimensions.width} × ${file.dimensions.height} px`
                          : file.extension.toUpperCase()}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Accessible Zero-Crop Lightbox */}
      {activeFile && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} fullscreen image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0B0D]/95 p-4 text-[#FFFFFF] sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 pb-3 font-mono text-xs uppercase tracking-[0.1em] text-[#B9B5AF]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="truncate">
              {String(activeImagePos + 1).padStart(2, "0")} /{" "}
              {String(imageIndices.length).padStart(2, "0")} —{" "}
              {activeFile.filename}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close fullscreen viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#77736E]/60 text-[#FFFFFF] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {imageIndices.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => {
                  const pos = imageIndices.indexOf(activeIndex);
                  setActiveIndex(
                    imageIndices[
                      (pos - 1 + imageIndices.length) % imageIndices.length
                    ]
                  );
                }}
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#77736E]/60 bg-[#0B0B0D]/80 text-[#FFFFFF] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34] sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={toAssetUrl(activeFile.path)}
              alt={`${projectTitle} — ${activeFile.filename}`}
              decoding="async"
              className="max-h-full max-w-full object-contain"
            />

            {imageIndices.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() => {
                  const pos = imageIndices.indexOf(activeIndex);
                  setActiveIndex(imageIndices[(pos + 1) % imageIndices.length]);
                }}
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#77736E]/60 bg-[#0B0B0D]/80 text-[#FFFFFF] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34] sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

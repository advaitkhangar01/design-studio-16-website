"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Maximize2, X } from "lucide-react";
import {
  isVideoFile,
  toAssetUrl,
  type AssetFile,
} from "@/data/projects";
import {
  getGalleryCaption,
  getGalleryPlateLabel,
} from "@/data/galleryCaptions";
import {
  getAspectRatio,
  getMediaOrientation,
} from "@/data/portfolioLayout";
import { UncroppedMedia } from "@/components/UncroppedMedia";

interface ProjectGalleryProps {
  projectTitle: string;
  projectCategory?: string;
  projectLocation?: string | null;
  mediaFiles: AssetFile[];
}

interface GalleryItem {
  file: AssetFile;
  originalIndex: number;
  /** 1-based sequence within photos or within videos */
  kindIndex: number;
  isVideo: boolean;
  ratio: number;
}

interface GalleryRow {
  id: string;
  kind: "lead" | "single" | "pair" | "triptych" | "video";
  items: GalleryItem[];
}

/**
 * Arranges project media into tight, balanced editorial rows where every item
 * in a multi-item row shares the exact same rendered height (via flex-grow
 * aspect weights) with strictly zero cropping.
 */
function buildGalleryRows(files: AssetFile[]): GalleryRow[] {
  let photoSeq = 0;
  let videoSeq = 0;

  const items: GalleryItem[] = files.map((file, originalIndex) => {
    const video = isVideoFile(file);
    const kindIndex = video ? ++videoSeq : ++photoSeq;
    const rawRatio = getAspectRatio(file.dimensions);
    const ratio = Math.max(0.45, Math.min(2.8, rawRatio));
    return { file, originalIndex, kindIndex, isVideo: video, ratio };
  });

  const rows: GalleryRow[] = [];
  let i = 0;

  while (i < items.length) {
    const current = items[i];

    // Videos stand full-width, or pair cleanly if two consecutive videos appear
    if (current.isVideo) {
      const next = items[i + 1];
      if (next && next.isVideo) {
        rows.push({
          id: `video-pair-${current.originalIndex}-${next.originalIndex}`,
          kind: "video",
          items: [current, next],
        });
        i += 2;
      } else {
        rows.push({
          id: `video-${current.originalIndex}`,
          kind: "video",
          items: [current],
        });
        i += 1;
      }
      continue;
    }

    const orient = getMediaOrientation(current.file.dimensions);

    // Lead plate: panoramic or wide/landscape opening frame spans full width
    if (i === 0 && (orient === "panoramic" || orient === "landscape")) {
      rows.push({
        id: `lead-${current.originalIndex}`,
        kind: "lead",
        items: [current],
      });
      i += 1;
      continue;
    }

    // Panoramic frames always get full-width cinematic framing
    if (orient === "panoramic") {
      rows.push({
        id: `single-${current.originalIndex}`,
        kind: "single",
        items: [current],
      });
      i += 1;
      continue;
    }

    const next = items[i + 1];
    const third = items[i + 2];

    // Group 3 consecutive portraits as a compact vertical triptych
    if (
      orient === "portrait" &&
      next &&
      !next.isVideo &&
      third &&
      !third.isVideo &&
      getMediaOrientation(next.file.dimensions) === "portrait" &&
      getMediaOrientation(third.file.dimensions) === "portrait"
    ) {
      rows.push({
        id: `triptych-${current.originalIndex}-${third.originalIndex}`,
        kind: "triptych",
        items: [current, next, third],
      });
      i += 3;
      continue;
    }

    // Avoid a 2+1 awkward ending: group 3 compatible square/landscape items when exactly 3 remain
    const remaining = items.length - i;
    if (
      remaining === 3 &&
      next &&
      !next.isVideo &&
      third &&
      !third.isVideo &&
      getMediaOrientation(next.file.dimensions) !== "panoramic" &&
      getMediaOrientation(third.file.dimensions) !== "panoramic"
    ) {
      const ratios = [current.ratio, next.ratio, third.ratio];
      const spread = Math.max(...ratios) / Math.min(...ratios);
      if (spread <= 2.2) {
        rows.push({
          id: `triptych-${current.originalIndex}-${third.originalIndex}`,
          kind: "triptych",
          items: [current, next, third],
        });
        i += 3;
        continue;
      }
    }

    // Pair two consecutive images if their proportions work harmoniously at equal height
    if (
      next &&
      !next.isVideo &&
      getMediaOrientation(next.file.dimensions) !== "panoramic"
    ) {
      const spread =
        Math.max(current.ratio, next.ratio) /
        Math.min(current.ratio, next.ratio);
      if (spread <= 2.4) {
        rows.push({
          id: `pair-${current.originalIndex}-${next.originalIndex}`,
          kind: "pair",
          items: [current, next],
        });
        i += 2;
        continue;
      }
    }

    rows.push({
      id: `single-${current.originalIndex}`,
      kind: "single",
      items: [current],
    });
    i += 1;
  }

  return rows;
}

export function ProjectGallery({
  projectTitle,
  projectCategory,
  projectLocation,
  mediaFiles,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const rows = useMemo(() => buildGalleryRows(mediaFiles), [mediaFiles]);

  const itemByIndex = useMemo(() => {
    const map = new Map<number, GalleryItem>();
    for (const row of rows) {
      for (const item of row.items) {
        map.set(item.originalIndex, item);
      }
    }
    return map;
  }, [rows]);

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
  const activeItem =
    activeIndex !== null ? itemByIndex.get(activeIndex) ?? null : null;
  const activeImagePos =
    activeIndex !== null ? imageIndices.indexOf(activeIndex) : -1;

  // Preload adjacent lightbox images for instant arrow navigation
  useEffect(() => {
    if (activeImagePos === -1 || imageIndices.length <= 1) return;
    const prevIdx =
      imageIndices[
        (activeImagePos - 1 + imageIndices.length) % imageIndices.length
      ];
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
      <div className="space-y-4 sm:space-y-5">
        {rows.map((row) => {
          const isMulti = row.items.length > 1;
          const isSoloPortrait =
            row.items.length === 1 &&
            !row.items[0].isVideo &&
            getMediaOrientation(row.items[0].file.dimensions) === "portrait";

          return (
            <div
              key={row.id}
              className={
                isMulti
                  ? "flex flex-col gap-4 sm:gap-5 md:flex-row md:items-start"
                  : isSoloPortrait
                    ? "mx-auto max-w-xl"
                    : "block"
              }
            >
              {row.items.map((item) => {
                const { file, originalIndex, kindIndex, isVideo, ratio } = item;
                const curated = getGalleryCaption(file);
                const plateLabel = getGalleryPlateLabel(file, kindIndex);
                const isLead = row.kind === "lead";
                const leadMeta = [projectCategory, projectLocation]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <figure
                    key={file.sha256 + file.path}
                    style={
                      isMulti
                        ? { flexGrow: ratio, flexBasis: 0 }
                        : undefined
                    }
                    className="group min-w-0 w-full"
                  >
                    {isVideo ? (
                      <div className="project-media-wrapper ds16-media-mat p-1.5 sm:p-2">
                        <UncroppedMedia
                          src={toAssetUrl(file.path)}
                          alt={`${projectTitle} — ${plateLabel}`}
                          dimensions={file.dimensions}
                          priority={originalIndex === 0}
                          isVideo
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(originalIndex)}
                        aria-label={`View ${projectTitle} — ${plateLabel} fullscreen`}
                        className="relative ds16-media-mat block w-full cursor-zoom-in p-1.5 text-left transition-colors duration-200 hover:border-[#DF6A34] sm:p-2"
                      >
                        <UncroppedMedia
                          src={toAssetUrl(file.path)}
                          alt={`${projectTitle} — ${plateLabel}`}
                          dimensions={file.dimensions}
                          priority={originalIndex === 0}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center border border-[#FFFFFF]/30 bg-[#0B0B0D]/70 text-[#FFFFFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    )}

                    <figcaption className="mt-1.5 flex items-baseline justify-between gap-3 px-0.5 text-[#77736E]">
                      <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                        {isVideo && (
                          <Film className="h-3 w-3 shrink-0 text-[#DF6A34]" />
                        )}
                        <span className="truncate text-[#242424]">
                          {plateLabel}
                        </span>
                        {curated?.note && (
                          <span className="hidden truncate font-sans text-[11px] normal-case tracking-normal text-[#77736E] sm:inline">
                            — {curated.note}
                          </span>
                        )}
                      </span>
                      {isLead && leadMeta ? (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-[#77736E]">
                          {leadMeta}
                        </span>
                      ) : isVideo ? (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-[#DF6A34]">
                          Walkthrough
                        </span>
                      ) : null}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Accessible Zero-Crop Lightbox */}
      {activeFile && activeIndex !== null && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} fullscreen image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0B0D]/95 p-4 text-[#FFFFFF] sm:p-5"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-[#B9B5AF]">
                {String(activeImagePos + 1).padStart(2, "0")} /{" "}
                {String(imageIndices.length).padStart(2, "0")}
                <span className="mx-2 text-[#77736E]">·</span>
                <span className="text-[#FFFFFF]">{projectTitle}</span>
              </p>
              <p className="truncate text-xs text-[#DF6A34]">
                {getGalleryPlateLabel(activeFile, activeItem.kindIndex)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close fullscreen viewer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#77736E]/60 text-[#FFFFFF] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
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
              alt={`${projectTitle} — ${getGalleryPlateLabel(activeFile, activeItem.kindIndex)}`}
              decoding="async"
              className="max-h-full max-w-full object-contain"
            />

            {imageIndices.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() => {
                  const pos = imageIndices.indexOf(activeIndex);
                  setActiveIndex(
                    imageIndices[(pos + 1) % imageIndices.length]
                  );
                }}
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#77736E]/60 bg-[#0B0B0D]/80 text-[#FFFFFF] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34] sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {imageIndices.length > 1 && (
            <div
              className="mt-3 flex items-center justify-center gap-2 overflow-x-auto pb-1 pt-2"
              onClick={(e) => e.stopPropagation()}
            >
              {imageIndices.map((idx) => {
                const file = mediaFiles[idx];
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={file.sha256 + file.path}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Jump to image ${imageIndices.indexOf(idx) + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-12 w-12 shrink-0 overflow-hidden border transition-all sm:h-14 sm:w-14 ${
                      isActive
                        ? "border-[#DF6A34] opacity-100"
                        : "border-transparent opacity-45 hover:opacity-85"
                    }`}
                  >
                    <img
                      src={toAssetUrl(file.path)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </>
  );
}

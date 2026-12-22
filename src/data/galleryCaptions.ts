import { isVideoFile, type AssetFile } from "@/data/projects";

export interface GalleryCaption {
  /** Human-readable architectural label, e.g. "Front Elevation at Dusk" */
  label: string;
  /** Optional short 1-line architectural context */
  note?: string;
}

/**
 * Optional curated captions keyed by asset `path` (from PROJECT_ASSET_INDEX.json).
 * Leave empty for any image to automatically fall back to clean plate numbering
 * ("Plate 01", "Film 01") — raw filenames are never displayed.
 */
export const GALLERY_CAPTIONS: Record<string, GalleryCaption> = {
  // Example:
  // "assets/images/projects/ds16/2.1/0-balaji-banquets.jpg": {
  //   label: "Main Entrance Facade",
  //   note: "Evening lighting highlighting the colonnade",
  // },
};

export function getGalleryCaption(file: AssetFile): GalleryCaption | null {
  return GALLERY_CAPTIONS[file.path] ?? null;
}

export function getGalleryPlateLabel(
  file: AssetFile,
  sequenceNumber: number
): string {
  const curated = getGalleryCaption(file);
  if (curated?.label) return curated.label;
  const num = String(sequenceNumber).padStart(2, "0");
  return isVideoFile(file) ? `Film ${num}` : `Plate ${num}`;
}

export function formatMediaSummary(files: AssetFile[]): string {
  const videoCount = files.filter(isVideoFile).length;
  const photoCount = files.length - videoCount;
  const parts: string[] = [];
  if (photoCount > 0) {
    parts.push(`${photoCount} ${photoCount === 1 ? "Photo" : "Photos"}`);
  }
  if (videoCount > 0) {
    parts.push(`${videoCount} ${videoCount === 1 ? "Film" : "Films"}`);
  }
  return parts.length > 0 ? parts.join(" · ") : "0 Media";
}

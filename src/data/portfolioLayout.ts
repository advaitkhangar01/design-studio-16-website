import {
  DS16_PROJECTS,
  type AssetDimensions,
  type ProjectRecord,
} from "@/data/projects";

export type MediaOrientation = "panoramic" | "landscape" | "square" | "portrait";

/**
 * Separately maintained editorial configuration for the Homepage Selected Work section.
 * References verified DS16 folder IDs only — never duplicates project metadata.
 */
export const HOMEPAGE_EDITORIAL_CONFIG = {
  leadProjectId: "9.8",
  complementaryPairIds: ["1.2", "2.3"],
  secondaryPairIds: ["9.9", "1.1"],
  supportingRowIds: ["11.15", "11.16"],
  closingPairIds: ["10.1", "9.10"],
} as const;

/**
 * Separately maintained editorial configuration for the Ongoing Projects page.
 */
export const ONGOING_EDITORIAL_CONFIG = {
  statusOrder: ["Under Construction", "Under Sanction", "Under Designing", "Ongoing"] as const,
  featuredProjectId: "9.6",
} as const;

/**
 * Editorial full-width highlights in the complete Projects archive.
 * Only projects with panoramic or high-impact cover photography should appear here.
 */
export const ARCHIVE_FEATURED_IDS = new Set<string>(["9.8", "1.2", "2.3", "9.9", "10.1"]);

export function getAspectRatio(dimensions?: AssetDimensions | null): number {
  if (!dimensions || dimensions.width <= 0 || dimensions.height <= 0) {
    return 1.33; // safe fallback only when dimensions are absent
  }
  return dimensions.width / dimensions.height;
}

export function getMediaOrientation(
  dimensions?: AssetDimensions | null
): MediaOrientation {
  const ratio = getAspectRatio(dimensions);
  if (ratio >= 1.75) return "panoramic";
  if (ratio >= 1.15) return "landscape";
  if (ratio >= 0.85) return "square";
  return "portrait";
}

export function getProjectAspectRatio(project: ProjectRecord): number {
  return getAspectRatio(project.coverImage?.dimensions);
}

export function getProjectOrientation(project: ProjectRecord): MediaOrientation {
  return getMediaOrientation(project.coverImage?.dimensions);
}

export function getHomepageSelectedComposition() {
  const byId = (id: string) =>
    DS16_PROJECTS.find((p) => p.folderId === id && p.coverImage !== null) ?? null;

  const lead = byId(HOMEPAGE_EDITORIAL_CONFIG.leadProjectId);
  const complementaryPair = HOMEPAGE_EDITORIAL_CONFIG.complementaryPairIds
    .map(byId)
    .filter((p): p is ProjectRecord => p !== null);
  const secondaryPair = HOMEPAGE_EDITORIAL_CONFIG.secondaryPairIds
    .map(byId)
    .filter((p): p is ProjectRecord => p !== null);
  const supportingRow = HOMEPAGE_EDITORIAL_CONFIG.supportingRowIds
    .map(byId)
    .filter((p): p is ProjectRecord => p !== null);
  const closingPair = HOMEPAGE_EDITORIAL_CONFIG.closingPairIds
    .map(byId)
    .filter((p): p is ProjectRecord => p !== null);

  return {
    lead,
    complementaryPair,
    secondaryPair,
    supportingRow,
    closingPair,
  };
}

export interface BalancedRow {
  id: string;
  layout: "full-width" | "pair" | "triptych" | "split-lead";
  projects: ProjectRecord[];
}

/**
 * Intelligently groups projects into balanced editorial rows based on each cover
 * image's actual intrinsic aspect ratio. This preserves reading order where
 * possible while preventing extreme height mismatches (e.g. a 0.47 portrait
 * beside a 2.50 panoramic) and eliminating large empty vertical gaps.
 */
export function buildBalancedPortfolioRows(
  projects: ProjectRecord[],
  options?: { enableEditorialHighlights?: boolean }
): BalancedRow[] {
  const enableHighlights = options?.enableEditorialHighlights ?? true;
  const rows: BalancedRow[] = [];
  const consumed = new Set<string>();

  const pushRow = (layout: BalancedRow["layout"], group: ProjectRecord[]) => {
    if (group.length === 0) return;
    group.forEach((p) => consumed.add(p.slug));
    rows.push({
      id: `${layout}-${group.map((p) => p.slug).join("_")}`,
      layout,
      projects: group,
    });
  };

  // Partition into buckets by compatible orientation while preserving original order
  const queue = projects.slice();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (consumed.has(current.slug)) continue;

    const orient = getProjectOrientation(current);
    const isHighlight =
      enableHighlights &&
      ARCHIVE_FEATURED_IDS.has(current.folderId) &&
      (orient === "panoramic" || orient === "landscape");

    // Layout 3: Full-width presentation for featured panoramic/landscape works
    if (isHighlight) {
      pushRow("full-width", [current]);
      continue;
    }

    // Panoramic images pair cleanly with another panoramic, or stand full-width
    if (orient === "panoramic") {
      const partnerIdx = queue.findIndex(
        (p) =>
          !consumed.has(p.slug) &&
          getProjectOrientation(p) === "panoramic" &&
          !(enableHighlights && ARCHIVE_FEATURED_IDS.has(p.folderId))
      );
      if (partnerIdx !== -1) {
        const [partner] = queue.splice(partnerIdx, 1);
        pushRow("pair", [current, partner]);
      } else {
        pushRow("full-width", [current]);
      }
      continue;
    }

    // Portrait images pair beautifully as 3-up vertical triptychs or 2-up pairs
    if (orient === "portrait") {
      const compatible = queue.filter(
        (p) => !consumed.has(p.slug) && getProjectOrientation(p) === "portrait"
      );
      if (compatible.length >= 2) {
        const p2 = compatible[0];
        const p3 = compatible[1];
        pushRow("triptych", [current, p2, p3]);
      } else if (compatible.length === 1) {
        pushRow("pair", [current, compatible[0]]);
      } else {
        // Check for a square companion if no portrait remains
        const sqIdx = queue.findIndex(
          (p) => !consumed.has(p.slug) && getProjectOrientation(p) === "square"
        );
        if (sqIdx !== -1) {
          const [sq] = queue.splice(sqIdx, 1);
          pushRow("pair", [current, sq]);
        } else {
          pushRow("split-lead", [current]);
        }
      }
      continue;
    }

    // Landscape & Square images pair harmoniously with landscape/square companions
    const compatible = queue.filter((p) => {
      if (consumed.has(p.slug)) return false;
      const o = getProjectOrientation(p);
      return (
        (o === "landscape" || o === "square") &&
        !(enableHighlights && ARCHIVE_FEATURED_IDS.has(p.folderId))
      );
    });

    if (compatible.length >= 1) {
      pushRow("pair", [current, compatible[0]]);
    } else {
      // Fallback: if a single panoramic remains, give it full width; else split-lead
      pushRow(
        getProjectRatioOrFallback(current) >= 1.5 ? "full-width" : "split-lead",
        [current]
      );
    }
  }

  return rows;
}

function getProjectRatioOrFallback(project: ProjectRecord): number {
  return getAspectRatio(project.coverImage?.dimensions);
}

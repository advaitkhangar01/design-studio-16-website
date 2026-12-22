import rawIndex from "../../PROJECT_ASSET_INDEX.json";

export interface AssetDimensions {
  width: number;
  height: number;
}

export interface AssetFile {
  filename: string;
  path: string;
  extension: string;
  size_bytes: number;
  dimensions: AssetDimensions | null;
  sha256: string;
}

export interface RawProjectCollection {
  collection_type: string;
  folder_id: string;
  folder_path: string;
  file_count: number;
  total_size_bytes: number;
  nested_subfolders: string[];
  cover_candidates_unconfirmed: string[];
  cover_candidate_method: string;
  files: AssetFile[];
}

export const PROJECT_CATEGORIES: Record<string, string> = {
  "01": "Urban Spaces",
  "02": "Banquet Hall",
  "03": "Multiplex",
  "04": "Hotels / Restaurants",
  "05": "Resorts",
  "06": "Schools",
  "07": "Industrial & Healthcare",
  "08": "Farm House",
  "09": "Residential & Commercial",
  "10": "Layout Development",
  "11": "Bungalows",
  "12": "Interior Design",
};

export type VerificationStatus = "verified" | "requires-verification";

export interface ProjectRecord {
  slug: string;
  folderId: string;
  collectionType: "ds16" | "legacy";
  categoryId: string | null;
  categoryName: string;
  title: string;
  location: string | null;
  status: string | null;
  verificationStatus: VerificationStatus;
  verificationNote: string | null;
  coverImage: AssetFile | null;
  mediaFiles: AssetFile[];
  totalSizeBytes: number;
  folderPath: string;
}

interface VerifiedMeta {
  title: string;
  categoryId: string;
  location: string | null;
  status: string | null;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
}

const VERIFIED_DS16_META: Record<string, VerifiedMeta> = {
  "1.1": {
    title: "Kalmeshwar Amenity Building",
    categoryId: "01",
    location: "Kalmeshwar",
    status: "Completed",
    verificationStatus: "verified",
  },
  "1.2": {
    title: "Mandir",
    categoryId: "01",
    location: null,
    status: "Completed",
    verificationStatus: "verified",
  },
  "2.1": {
    title: "Balaji Banquets",
    categoryId: "02",
    location: "Umred",
    status: "Completed",
    verificationStatus: "verified",
  },
  "2.2": {
    title: "Dr. Babasaheb Ambedkar Community Hall",
    categoryId: "02",
    location: null,
    status: "Pending",
    verificationStatus: "requires-verification",
    verificationNote:
      "Cover image matches project-tiles/1.3-babasaheb-ambedkar-bhavan.jpg while folder ID is 2.2; location requires confirmation.",
  },
  "2.3": {
    title: "Raut Celebration",
    categoryId: "02",
    location: "Zinga Bai Takli, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "3.1": {
    title: "Balaji Multiplex",
    categoryId: "03",
    location: "Umred",
    status: "Completed",
    verificationStatus: "verified",
  },
  "4.1": {
    title: "The Galaxy Hotel",
    categoryId: "04",
    location: "Chhindwara",
    status: "Completed",
    verificationStatus: "verified",
  },
  "4.2": {
    title: "Maharaja Family Restaurant & Lawn",
    categoryId: "04",
    location: "Kondhali",
    status: "Completed",
    verificationStatus: "verified",
  },
  "5.1": {
    title: "Tadoba Resort",
    categoryId: "05",
    location: "Tadoba",
    status: "Pending",
    verificationStatus: "verified",
  },
  "5.2": {
    title: "Resort at Mansar",
    categoryId: "05",
    location: "Mansar, Near Ramtek",
    status: "Pending",
    verificationStatus: "verified",
  },
  "6.1": {
    title: "Yasodha Public School",
    categoryId: "06",
    location: "Trimurti Nagar, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "7.1": {
    title: "Pharmacy at KRIIMS Hospital",
    categoryId: "07",
    location: "Butibori",
    status: "Under Designing",
    verificationStatus: "verified",
  },
  "8.1": {
    title: "Dr. Vikas Bhute Farmhouse",
    categoryId: "08",
    location: "Saoner",
    status: "Completed",
    verificationStatus: "verified",
  },
  "8.2": {
    title: "Nimbhorkar Farmhouse",
    categoryId: "08",
    location: "Ubgi Village, Near Katol",
    status: "Completed",
    verificationStatus: "verified",
  },
  "9.1": {
    title: "Swami Pride",
    categoryId: "09",
    location: "Wardha",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "9.2": {
    title: "Complex in Wardha",
    categoryId: "09",
    location: "Gopal Nagar, Nagpur",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "9.4": {
    title: "Friends Colony",
    categoryId: "09",
    location: "Friends Colony, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "9.5": {
    title: "Saubhgya Saritha Plaza",
    categoryId: "09",
    location: "Kalmeshwar",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "9.6": {
    title: "Asra Twins",
    categoryId: "09",
    location: "Pimpri, Wardha",
    status: "Under Sanction",
    verificationStatus: "verified",
  },
  "9.7": {
    title: "Apartments Building",
    categoryId: "09",
    location: "Gopal Nagar, Nagpur",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "9.8": {
    title: "Asra Twins Building",
    categoryId: "09",
    location: "Wardha",
    status: "Completed",
    verificationStatus: "verified",
  },
  "9.9": {
    title: "Kalmeshwar Shopping Complex",
    categoryId: "09",
    location: "Kalmeshwar",
    status: "Completed",
    verificationStatus: "verified",
  },
  "9.10": {
    title: "Milind Bachawar Apartments",
    categoryId: "09",
    location: null,
    status: "Completed",
    verificationStatus: "verified",
  },
  "10.1": {
    title: "Mathura Nagar Plotted Development",
    categoryId: "10",
    location: "Mathura Nagar",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.1": {
    title: "Dr. Sachin Patil Residence",
    categoryId: "11",
    location: "Wanadongri, Nagpur",
    status: "Under Designing",
    verificationStatus: "verified",
  },
  "11.2": {
    title: "Atul Borkar Residence",
    categoryId: "11",
    location: "Shakkardhara, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.3": {
    title: "Project 11.3",
    categoryId: "11",
    location: null,
    status: null,
    verificationStatus: "requires-verification",
    verificationNote:
      "Folder 11.3 exists in ds16/ while legacy database assigned 11.3 to Dr. Atul Borkar Residence.",
  },
  "11.4": {
    title: "Ghatole Residence",
    categoryId: "11",
    location: "Nagpur, Maharashtra",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.5": {
    title: "Rajesh Gorle Residence",
    categoryId: "11",
    location: "Nagpur, Maharashtra",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.6": {
    title: "Raju Kotewar Residence",
    categoryId: "11",
    location: "Katol, Maharashtra",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.7": {
    title: "Sulekha Tai Kumbhare Residence",
    categoryId: "11",
    location: "Kamptee, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.8": {
    title: "Advocate Motwani Residence",
    categoryId: "11",
    location: "Arvi, Wardha",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.9": {
    title: "Abhishek Residence",
    categoryId: "11",
    location: null,
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.10": {
    title: "Babbu Sheikh Residence",
    categoryId: "11",
    location: "Katol, Maharashtra",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.12": {
    title: "Tushar Shelke Residence",
    categoryId: "11",
    location: "Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.13": {
    title: "Rajesh Ghangane Residence",
    categoryId: "11",
    location: "Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.14": {
    title: "Ajay Sardekar Residence",
    categoryId: "11",
    location: "Trimurti Nagar, Nagpur",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "11.15": {
    title: "Amit Mahajan Bungalow",
    categoryId: "11",
    location: null,
    status: "Completed",
    verificationStatus: "verified",
  },
  "11.16": {
    title: "Ashish Ambhore Bungalow",
    categoryId: "11",
    location: null,
    status: "Completed",
    verificationStatus: "verified",
  },
  "12.1": {
    title: "Interior Project 12.1",
    categoryId: "12",
    location: null,
    status: null,
    verificationStatus: "requires-verification",
    verificationNote:
      "Legacy database contained duplicate 12.1 entries (Nimbhorkar Interior and Vibour Gujarati); requires owner confirmation.",
  },
  "12.2": {
    title: "Chandrakant Yenurkar Interior",
    categoryId: "12",
    location: "Nalco Society",
    status: "Completed",
    verificationStatus: "verified",
  },
  "12.4": {
    title: "Hemant Balekar Interior",
    categoryId: "12",
    location: "Manish Nagar, Nagpur",
    status: "Completed",
    verificationStatus: "verified",
  },
  "12.7": {
    title: "Bungalow Interior — Narendra Nagar",
    categoryId: "12",
    location: "Narendra Nagar, Nagpur",
    status: "Under Construction",
    verificationStatus: "verified",
  },
  "12.8": {
    title: "Pharmacy Interior (12.8)",
    categoryId: "12",
    location: "Ramdaspeth, Nagpur",
    status: "Completed",
    verificationStatus: "requires-verification",
    verificationNote:
      "Cover image matches project-tiles/7.1-kriims-hospital.jpg; mapping between 7.1 and 12.8 requires confirmation.",
  },
  "12.10": {
    title: "Bungalow Interior — BKC",
    categoryId: "12",
    location: "BKC, Mumbai",
    status: "Completed",
    verificationStatus: "verified",
  },
};

const VIDEO_EXTENSIONS = new Set([".mp4", ".mov", ".webm", ".m4v", ".avi", ".mkv"]);

export function isVideoFile(file: AssetFile): boolean {
  return VIDEO_EXTENSIONS.has(file.extension.toLowerCase());
}

export function toAssetUrl(relPath: string): string {
  return (
    "/" +
    relPath
      .replace(/^\/+/, "")
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/")
  );
}

function pickCover(col: RawProjectCollection): AssetFile | null {
  const imageFiles = col.files.filter((f) => !isVideoFile(f));
  if (imageFiles.length === 0) return null;
  if (col.cover_candidates_unconfirmed.length > 0) {
    const firstCandidate = col.cover_candidates_unconfirmed[0];
    const matched = imageFiles.find((f) => f.path === firstCandidate);
    if (matched) return matched;
  }
  return imageFiles[0];
}

function formatLegacyTitle(folderId: string): string {
  return folderId
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

const ds16Raw = rawIndex.ds16_projects as RawProjectCollection[];
const legacyRaw = rawIndex.legacy_projects as RawProjectCollection[];

export const DS16_PROJECTS: ProjectRecord[] = ds16Raw.map((col) => {
  const meta = VERIFIED_DS16_META[col.folder_id];
  const catPrefix = col.folder_id.split(".")[0].padStart(2, "0");
  const categoryId = meta?.categoryId ?? (PROJECT_CATEGORIES[catPrefix] ? catPrefix : null);
  const categoryName = categoryId ? PROJECT_CATEGORIES[categoryId] : "Uncategorized";

  return {
    slug: col.folder_id,
    folderId: col.folder_id,
    collectionType: "ds16",
    categoryId,
    categoryName,
    title: meta?.title ?? `Project ${col.folder_id}`,
    location: meta?.location ?? null,
    status: meta?.status ?? null,
    verificationStatus: meta?.verificationStatus ?? "requires-verification",
    verificationNote: meta?.verificationNote ?? null,
    coverImage: pickCover(col),
    mediaFiles: col.files,
    totalSizeBytes: col.total_size_bytes,
    folderPath: col.folder_path,
  };
});

export const LEGACY_PROJECTS: ProjectRecord[] = legacyRaw.map((col) => ({
  slug: `legacy-${col.folder_id}`,
  folderId: col.folder_id,
  collectionType: "legacy",
  categoryId: null,
  categoryName: "Archive Collection",
  title: formatLegacyTitle(col.folder_id),
  location: null,
  status: null,
  verificationStatus: "requires-verification",
  verificationNote:
    "Preserved legacy image folder outside ds16/; retained as an independent asset collection pending verification.",
  coverImage: pickCover(col),
  mediaFiles: col.files,
  totalSizeBytes: col.total_size_bytes,
  folderPath: col.folder_path,
}));

export const ALL_PROJECTS: ProjectRecord[] = [...DS16_PROJECTS, ...LEGACY_PROJECTS];

const FEATURED_IDS = ["9.8", "1.2", "2.3", "9.9", "1.1", "11.15", "11.16", "10.1", "9.10"];

export function getFeaturedProjects(): ProjectRecord[] {
  return FEATURED_IDS.map((id) => DS16_PROJECTS.find((p) => p.folderId === id)).filter(
    (p): p is ProjectRecord => Boolean(p && p.coverImage)
  );
}

const ACTIVE_STATUSES = new Set([
  "Under Construction",
  "Under Sanction",
  "Under Designing",
  "Ongoing",
]);

export function getOngoingProjects(): ProjectRecord[] {
  return DS16_PROJECTS.filter(
    (p) =>
      p.verificationStatus === "verified" &&
      p.status !== null &&
      ACTIVE_STATUSES.has(p.status) &&
      p.coverImage !== null
  );
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectRecord | null;
  next: ProjectRecord | null;
} {
  const idx = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_PROJECTS[idx - 1] : null,
    next: idx < ALL_PROJECTS.length - 1 ? ALL_PROJECTS[idx + 1] : null,
  };
}

export function getRelatedProjects(project: ProjectRecord, limit = 3): ProjectRecord[] {
  const sameCategory = DS16_PROJECTS.filter(
    (p) =>
      p.slug !== project.slug &&
      p.categoryId === project.categoryId &&
      p.coverImage !== null
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = DS16_PROJECTS.filter(
    (p) =>
      p.slug !== project.slug &&
      p.categoryId !== project.categoryId &&
      p.verificationStatus === "verified" &&
      p.coverImage !== null
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const ASSET_INDEX_SUMMARY = rawIndex.summary;

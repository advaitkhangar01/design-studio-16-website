export type CategoryImageSourceType = "local" | "legacy-remote";

export interface ProjectCategoryIndexItem {
  /** Matches keys in PROJECT_CATEGORIES ("01"–"12"). */
  id: string;
  /** Independent fixed two-digit display identifier ("01"–"12"). */
  number: string;
  /** Exact uppercase label from the original Design Studio 16 Project Index. */
  label: string;
  /**
   * Verified image source URL.
   * Local preserved assets are used wherever available in the repository;
   * legacy external Unsplash photographs retain their exact photo IDs without
   * server-side `fit=crop` so the complete original frame is preserved.
   */
  imageSrc: string;
  /** Original `src` attribute recorded in legacy `pages/past-works.html`. */
  legacySourceUrl: string;
  /** Whether the photograph is served locally or from its verified legacy remote source. */
  sourceType: CategoryImageSourceType;
  /** Intrinsic pixel width of `imageSrc` for zero-CLS layout. */
  naturalWidth: number;
  /** Intrinsic pixel height of `imageSrc` for zero-CLS layout. */
  naturalHeight: number;
  /** Accessible alternative text describing the architectural category photograph. */
  alt: string;
  /** Navigation route connecting directly into the existing category filter. */
  href: string;
}

/**
 * Centralized 12-category photographic Project Index configuration.
 *
 * Source of truth verified against:
 * - Legacy branch `archive/pre-redesign-2026-12-22:pages/past-works.html`
 * - Reference screenshot `Screenshot 2026-12-22 211657.png`
 *
 * Category 02 (`BANQUET HALL`) uses the exact preserved local studio asset
 * `/assets/images/projects/balaji-banquets/banquet-2.jpg` (1024x837).
 *
 * Categories 01 and 03–12 were external Unsplash URLs in the legacy website
 * and are not stored locally; they reference the exact same verified Unsplash
 * photo IDs without `h=600&fit=crop` so images remain completely uncropped.
 */
export const PROJECT_CATEGORY_INDEX: readonly ProjectCategoryIndexItem[] = [
  {
    id: "01",
    number: "01",
    label: "URBAN SPACES",
    imageSrc:
      "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 640,
    alt: "Tree-lined public park walkway representing Urban Spaces architecture",
    href: "/projects?category=01#project-listings",
  },
  {
    id: "02",
    number: "02",
    label: "BANQUET HALL",
    imageSrc: "/assets/images/projects/balaji-banquets/banquet-2.jpg",
    legacySourceUrl: "../assets/images/projects/balaji-banquets/banquet-2.jpg",
    sourceType: "local",
    naturalWidth: 1024,
    naturalHeight: 837,
    alt: "Neoclassical facade of Balaji Banquets representing Banquet Hall projects",
    href: "/projects?category=02#project-listings",
  },
  {
    id: "03",
    number: "03",
    label: "MULTIPLEX",
    imageSrc:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 640,
    alt: "Dark cinema auditorium aisle with illuminated steps representing Multiplex projects",
    href: "/projects?category=03#project-listings",
  },
  {
    id: "04",
    number: "04",
    label: "HOTELS",
    imageSrc:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 640,
    alt: "Hospitality lounge deck and pool terrace representing Hotel projects",
    href: "/projects?category=04#project-listings",
  },
  {
    id: "05",
    number: "05",
    label: "RESORTS",
    imageSrc:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 640,
    alt: "Coastal infinity pool framed by palm trees representing Resort projects",
    href: "/projects?category=05#project-listings",
  },
  {
    id: "06",
    number: "06",
    label: "SCHOOLS",
    imageSrc:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 629,
    alt: "Symmetrical academic campus building across an open lawn representing School projects",
    href: "/projects?category=06#project-listings",
  },
  {
    id: "07",
    number: "07",
    label: "INDUSTRIAL PROJECTS",
    imageSrc:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 653,
    alt: "Curved institutional reception lobby representing Industrial Projects",
    href: "/projects?category=07#project-listings",
  },
  {
    id: "08",
    number: "08",
    label: "FARM HOUSE",
    imageSrc:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 1440,
    alt: "Contemporary cantilevered residence facade representing Farm House projects",
    href: "/projects?category=08#project-listings",
  },
  {
    id: "09",
    number: "09",
    label: "RESIDENTIAL & COMMERCIAL BUILDINGS",
    imageSrc:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 1280,
    alt: "Multi-storey apartment and commercial facade representing Residential & Commercial Buildings",
    href: "/projects?category=09#project-listings",
  },
  {
    id: "10",
    number: "10",
    label: "LAYOUT DEVELOPMENT",
    imageSrc:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 640,
    alt: "Architectural glass towers and planned urban grid representing Layout Development",
    href: "/projects?category=10#project-listings",
  },
  {
    id: "11",
    number: "11",
    label: "BUNGALOWS",
    imageSrc:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 653,
    alt: "Modern open-plan bungalow interior and terrace representing Bungalows projects",
    href: "/projects?category=11#project-listings",
  },
  {
    id: "12",
    number: "12",
    label: "INTERIOR DESIGNING",
    imageSrc:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=960&q=80",
    legacySourceUrl:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=600&fit=crop",
    sourceType: "legacy-remote",
    naturalWidth: 960,
    naturalHeight: 506,
    alt: "Minimalist living room composition representing Interior Designing projects",
    href: "/projects?category=12#project-listings",
  },
];

/** Groups the 12 categories into 4 sequential rows of 3 for desktop alignment. */
export const PROJECT_CATEGORY_ROWS: readonly (readonly ProjectCategoryIndexItem[])[] = [
  PROJECT_CATEGORY_INDEX.slice(0, 3),
  PROJECT_CATEGORY_INDEX.slice(3, 6),
  PROJECT_CATEGORY_INDEX.slice(6, 9),
  PROJECT_CATEGORY_INDEX.slice(9, 12),
];

/** Groups the 12 categories into 6 sequential rows of 2 for balanced tablet alignment. */
export const PROJECT_CATEGORY_TABLET_ROWS: readonly (readonly ProjectCategoryIndexItem[])[] = [
  PROJECT_CATEGORY_INDEX.slice(0, 2),
  PROJECT_CATEGORY_INDEX.slice(2, 4),
  PROJECT_CATEGORY_INDEX.slice(4, 6),
  PROJECT_CATEGORY_INDEX.slice(6, 8),
  PROJECT_CATEGORY_INDEX.slice(8, 10),
  PROJECT_CATEGORY_INDEX.slice(10, 12),
];

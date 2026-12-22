import {
  Armchair,
  Box,
  Building2,
  Compass,
  DraftingCompass,
  FileCheck2,
  Landmark,
  LayoutGrid,
  PenTool,
  Search,
  type LucideProps,
} from "lucide-react";

export function ServiceIcon({
  slug,
  className = "h-5 w-5",
  ...props
}: { slug: string } & LucideProps) {
  switch (slug) {
    case "planning":
      return <Compass className={className} {...props} />;
    case "interior-design":
      return <Armchair className={className} {...props} />;
    case "urban-design":
      return <Landmark className={className} {...props} />;
    case "layout-design":
      return <LayoutGrid className={className} {...props} />;
    case "sanction":
      return <FileCheck2 className={className} {...props} />;
    case "visualization":
      return <Box className={className} {...props} />;
    default:
      return <Compass className={className} {...props} />;
  }
}

export function ProcessStageIcon({
  step,
  className = "h-5 w-5",
  ...props
}: { step: string } & LucideProps) {
  switch (step) {
    case "01":
      return <Search className={className} {...props} />;
    case "02":
      return <PenTool className={className} {...props} />;
    case "03":
      return <DraftingCompass className={className} {...props} />;
    case "04":
      return <Building2 className={className} {...props} />;
    default:
      return <Compass className={className} {...props} />;
  }
}

/**
 * Reuses existing high-resolution studio photography as subtle background
 * textures inside process stage tiles (with heavy scrims for readability).
 */
export const PROCESS_STAGE_IMAGES: Record<string, string> = {
  "01": "/assets/images/projects/ds16/8.1/0-bhute-cam-med-01-copy.jpg",
  "02": "/assets/images/projects/ds16/5.2/1-club-cam-01-copy.jpg",
  "03": "/assets/images/projects/ds16/9.6/0-pipri-51-cam01.jpg.jpeg",
  "04": "/assets/images/projects/ds16/11.1/2-sachin-patil-02-cam01-copy.jpg",
};

/** Subtle architectural drafting scale bar graphic */
export function ArchitecturalScaleBar({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const stroke = dark ? "rgba(244,241,235,0.35)" : "rgba(11,11,13,0.28)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 18"
      fill="none"
      className={`h-[18px] w-[180px] shrink-0 ${className}`}
    >
      <line x1="0" y1="12" x2="180" y2="12" stroke={stroke} strokeWidth="1" />
      <line x1="0" y1="4" x2="0" y2="16" stroke="#DF6A34" strokeWidth="1.5" />
      <line x1="45" y1="8" x2="45" y2="14" stroke={stroke} strokeWidth="1" />
      <line x1="90" y1="5" x2="90" y2="15" stroke="#DF6A34" strokeWidth="1" />
      <line x1="135" y1="8" x2="135" y2="14" stroke={stroke} strokeWidth="1" />
      <line x1="180" y1="4" x2="180" y2="16" stroke={stroke} strokeWidth="1" />
      <rect x="0" y="9" width="45" height="3" fill="#DF6A34" fillOpacity="0.65" />
      <rect x="90" y="9" width="45" height="3" fill={stroke} fillOpacity="0.35" />
    </svg>
  );
}

/** Minimal isometric cube drafting motif for section headers */
export function IsometricGridMotif({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const stroke = dark ? "rgba(244,241,235,0.35)" : "rgba(11,11,13,0.25)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 64"
      fill="none"
      className={`h-14 w-[80px] shrink-0 ${className}`}
    >
      <polygon
        points="44,4 80,22 44,40 8,22"
        stroke="#DF6A34"
        strokeWidth="1.2"
        fill="#DF6A34"
        fillOpacity="0.08"
      />
      <polygon points="8,22 44,40 44,60 8,42" stroke={stroke} strokeWidth="1" />
      <polygon points="80,22 44,40 44,60 80,42" stroke={stroke} strokeWidth="1" />
      <line x1="44" y1="4" x2="44" y2="40" stroke={stroke} strokeWidth="0.75" strokeDasharray="3 3" />
    </svg>
  );
}

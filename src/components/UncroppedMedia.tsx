import type { AssetDimensions } from "@/data/projects";

interface UncroppedMediaProps {
  src: string;
  alt: string;
  dimensions?: AssetDimensions | null;
  priority?: boolean;
  className?: string;
  isVideo?: boolean;
}

export function UncroppedMedia({
  src,
  alt,
  dimensions,
  priority = false,
  className = "",
  isVideo = false,
}: UncroppedMediaProps) {
  if (isVideo) {
    return (
      <div className={`ds16-media-frame ${className}`}>
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          className="ds16-media-img"
          aria-label={alt}
        />
      </div>
    );
  }

  return (
    <div className={`ds16-media-frame ${className}`}>
      <img
        src={src}
        alt={alt}
        width={dimensions?.width}
        height={dimensions?.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="ds16-media-img"
      />
    </div>
  );
}

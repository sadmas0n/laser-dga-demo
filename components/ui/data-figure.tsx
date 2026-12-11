import React from "react";
import figureDimensions from "@/src/data/figure-dimensions.json";
export function DataFigure({
  src,
  caption,
  className = "",
  width,
  height,
  motionSrc,
  priority = false,
}: {
  src: string;
  caption: string;
  className?: string;
  width?: number;
  height?: number;
  motionSrc?: string;
  priority?: boolean;
  ru?: boolean;
}) {
  const dimensions = figureDimensions[src as keyof typeof figureDimensions];
  const intrinsicWidth = dimensions?.[0] ?? width;
  const intrinsicHeight = dimensions?.[1] ?? height;
  return (
    <figure className={`data-figure ${className}`}>
      <div className="data-figure-preview">
        <picture style={intrinsicWidth ? { width: intrinsicWidth } : undefined}>
          {motionSrc && (
            <source
              media="(prefers-reduced-motion: no-preference)"
              srcSet={motionSrc}
            />
          )}
          <img
            src={src}
            alt={caption}
            width={intrinsicWidth}
            height={intrinsicHeight}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

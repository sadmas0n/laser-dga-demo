import React from "react";
export function DataFigure({
  src,
  caption,
  className = "",
  width,
  height,
  motionSrc,
}: {
  src: string;
  caption: string;
  className?: string;
  width?: number;
  height?: number;
  motionSrc?: string;
  ru?: boolean;
}) {
  return (
    <figure className={`data-figure ${className}`}>
      <div className="data-figure-preview">
        <picture>
          {motionSrc && (
            <source
              media="(prefers-reduced-motion: no-preference)"
              srcSet={motionSrc}
            />
          )}
          <img
            src={src}
            alt={caption}
            width={width}
            height={height}
            loading="lazy"
          />
        </picture>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

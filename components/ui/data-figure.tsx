import React from "react";
import "@/src/data-viewer.js";
export function DataFigure({
  src,
  caption,
  className = "",
  width,
  height,
  ru = false,
}: {
  src: string;
  caption: string;
  className?: string;
  width?: number;
  height?: number;
  ru?: boolean;
}) {
  const original = src.endsWith("/about-2.webp")
    ? "./assets/data-originals/about-2.jpg"
    : src.endsWith("/contact-1.webp")
      ? "./assets/data-originals/contact-1.webp"
      : src;
  return (
    <figure className={`data-figure ${className}`}>
      <button
        type="button"
        className="data-figure-preview"
        data-figure-src={original}
        data-figure-caption={caption}
        aria-label={`${ru ? "Увеличить изображение" : "Enlarge image"}: ${caption}`}
      >
        <img
          src={src}
          alt={caption}
          width={width}
          height={height}
          loading="lazy"
        />
        <span className="data-figure-action">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="6" />
            <path d="m15 15 6 6M7 10h6M10 7v6" />
          </svg>
          {ru ? "Рассмотреть" : "Inspect image"}
        </span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

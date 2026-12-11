"use client";

import React from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { motionTokens as motionSettings } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { Navigation } from "./site-navigation";
import type { TemplateConfig } from "./template-types";
export { Navigation } from "./site-navigation";
export type { TemplateConfig } from "./template-types";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "ghost" | "gradient" | "brand";
  size?: "default" | "sm" | "lg";
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "default",
      size = "default",
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const variants = {
      default: "bg-white text-black hover:bg-neutral-200",
      secondary: "bg-neutral-800 text-white hover:bg-neutral-700",
      ghost: "text-white hover:bg-neutral-800/50",
      gradient:
        "bg-gradient-to-b from-white via-white/95 to-white/60 text-black hover:scale-[1.03] active:scale-[.98]",
      brand: "bg-[#c51b25] text-white hover:bg-[#a4141d]",
    };
    const sizes = {
      default: "min-h-11 px-5 py-2 text-sm",
      sm: "min-h-11 px-5 text-sm",
      lg: "min-h-12 px-8 py-3 text-base",
    };
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
const defaults = {
  title: (
    <>
      Give your big idea
      <br />
      the website it deserves
    </>
  ),
  description: (
    <>
      Landing page kit template with React, Shadcn/ui and Tailwind
      <br />
      that you can copy/paste into your project.
    </>
  ),
  announcement: "New version of template is out!",
  announcementLink: {
    label: "Read more",
    href: "#documentation",
  },
  action: {
    label: "Get started",
    href: "#getting-started",
  },
  links: [
    {
      label: "Getting started",
      href: "#getting-started",
    },
    {
      label: "Components",
      href: "#components",
    },
    {
      label: "Documentation",
      href: "#documentation",
    },
  ],
  image: "./assets/template/dashboard.webp",
  imageAlt: "Dashboard preview showing analytics and metrics interface",
};
export const Hero = React.memo(({ config }: { config: TemplateConfig }) => {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  React.useEffect(() => {
    const distance = reduce ? 0 : motionSettings.distance.md;
    const duration = reduce
      ? motionSettings.duration.fallback
      : motionSettings.duration.slow;
    const controls = animate([
      [
        "h1",
        {
          opacity: [0, 1],
          y: [distance, 0],
        },
        {
          duration,
          ease: motionSettings.easing.smooth,
        },
      ],
      [
        ".hero-motion-description",
        {
          opacity: [0, 1],
          y: [distance, 0],
        },
        {
          duration,
          ease: motionSettings.easing.smooth,
          at: reduce ? 0 : motionSettings.stagger,
        },
      ],
      [
        ".template-image-inspect",
        {
          opacity: [0, 1],
          scale: [reduce ? 1 : motionSettings.scale.enter, 1],
        },
        {
          duration,
          ease: motionSettings.easing.smooth,
          at: reduce ? 0 : motionSettings.stagger * 2,
        },
      ],
    ]);
    return () => controls.stop();
  }, [animate, reduce, config.locale]);
  const action = config.action ?? defaults.action;
  return (
    <section
      ref={scope}
      className="template-hero relative flex min-h-screen flex-col items-center justify-start overflow-clip bg-black px-5 pb-12 pt-32 text-white md:pt-40"
    >
      <aside className="template-entrance mb-8 inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-center text-sm text-neutral-300">
        <span>{config.announcement ?? defaults.announcement}</span>
        {(config.announcementLink ??
          (!config.brand ? defaults.announcementLink : null)) && (
          <a
            className="text-white underline underline-offset-4"
            href={(config.announcementLink ?? defaults.announcementLink).href}
          >
            {(config.announcementLink ?? defaults.announcementLink).label}
          </a>
        )}
      </aside>
      <h1 className="template-entrance mb-6 max-w-4xl text-center text-4xl leading-[1.08] font-medium tracking-[-.05em] text-balance md:text-6xl lg:text-7xl">
        {config.title ?? defaults.title}
      </h1>
      <p className="hero-motion-description template-entrance mb-9 max-w-3xl text-center text-base leading-7 text-pretty text-neutral-300 md:text-lg">
        {config.description ?? defaults.description}
      </p>
      <a
        className={cn(
          "template-entrance relative z-10 mb-16 inline-flex min-h-12 items-center justify-center rounded-lg px-8 py-3 text-base font-medium transition-[background-color,transform] duration-200 hover:scale-[1.02] motion-reduce:transform-none",
          config.brand
            ? "bg-[#c51b25] text-white hover:bg-[#a4141d]"
            : "bg-gradient-to-b from-white via-white/95 to-white/60 text-black",
        )}
        href={action.href}
      >
        {action.label}
      </a>
      {config.beforeImage}
      <figure className="template-entrance relative w-full max-w-5xl">
        {config.glow !== false && (
          <img
            src="./assets/template/glow.webp"
            alt=""
            width="1600"
            height="900"
            className="pointer-events-none absolute -top-20 left-1/2 z-0 w-[90%] -translate-x-1/2 grayscale"
            aria-hidden="true"
          />
        )}
        <div className="template-image-inspect">
          <img
            src={config.image ?? defaults.image}
            alt={config.imageAlt ?? defaults.imageAlt}
            width="1600"
            height={config.brand ? "1011" : "1000"}
            className="relative z-10 h-auto w-full rounded-lg border border-neutral-700 bg-white object-contain shadow-2xl"
            fetchPriority="high"
          />
        </div>
        {config.imageCaption && (
          <figcaption className="relative z-10 pt-4 text-center text-sm text-neutral-400">
            {config.imageCaption}
          </figcaption>
        )}
      </figure>
    </section>
  );
});
Hero.displayName = "Hero";

// Reusable integration of the supplied Navigation + Hero template.
export default function Component({
  config = {},
}: {
  config?: TemplateConfig;
}) {
  return (
    <>
      <Navigation config={config} />
      <Hero config={config} />
    </>
  );
}

"use client";

import React from "react";
import { enforceEnglish } from "@/src/english-only";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import { motionTokens as motionSettings } from "@/lib/motion-tokens";
import { installApprovedMotion } from "@/src/approved-motion.js";
import { cn } from "@/lib/utils";
import { siteLinks, pageHref } from "@/src/site-navigation";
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
const MenuIcon = ({ close }: { close: boolean }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {close ? (
      <path d="m6 6 12 12M18 6 6 18" />
    ) : (
      <path d="M4 6h16M4 12h16M4 18h16" />
    )}
  </svg>
);
export interface TemplateConfig {
  title?: React.ReactNode;
  description?: React.ReactNode;
  announcement?: string;
  announcementLink?: {
    label: string;
    href: string;
  };
  action?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  links?: {
    label: string;
    href: string;
    active?: boolean;
  }[];
  image?: string;
  imageAlt?: string;
  glow?: boolean;
  brand?: boolean;
  locale?: "en" | "ru";
  onLocaleChange?: () => void;
  imageCaption?: string;
  beforeImage?: React.ReactNode;
}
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
export const Navigation = React.memo(
  ({ config }: { config: TemplateConfig }) => {
    const [open, setOpen] = React.useState(false);
    const reduceMenu = useReducedMotion();
    const toggle = React.useRef<HTMLButtonElement>(null);
    const ru = false;
    React.useEffect(enforceEnglish, []);
    React.useEffect(() => installApprovedMotion(), []);
    React.useEffect(() => {
      const close = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      };
      const media = matchMedia("(min-width: 1024px)");
      const resize = () => {
        if (media.matches) setOpen(false);
      };
      document.addEventListener("keydown", close);
      const dismiss = () => setOpen(false);
      window.addEventListener("site-menu-close", dismiss);
      media.addEventListener("change", resize);
      return () => {
        document.removeEventListener("keydown", close);
        window.removeEventListener("site-menu-close", dismiss);
        media.removeEventListener("change", resize);
      };
    }, []);
    const links: NonNullable<TemplateConfig["links"]> =
      config.links ?? siteLinks(config.locale ?? "en");
    const items = (mobile = false) =>
      links.map((link) => (
        <motion.a
          key={link.label}
          variants={
            mobile
              ? {
                  closed: {
                    opacity: 0,
                    y: reduceMenu ? 0 : -motionSettings.distance.sm,
                  },
                  open: { opacity: 1, y: 0 },
                }
              : undefined
          }
          transition={{
            duration: reduceMenu
              ? motionSettings.duration.fallback
              : motionSettings.duration.normal,
            ease: motionSettings.easing.smooth,
          }}
          href={link.href}
          aria-current={link.active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={cn(
            "text-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500",
            mobile ? "py-3" : "py-2",
            link.active
              ? "text-white underline decoration-[#e31b23] underline-offset-8"
              : "text-neutral-300",
          )}
        >
          {link.label}
          {!mobile && (
            <motion.span
              className="nav-active-line"
              aria-hidden="true"
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: link.active ? 1 : 0,
              }}
              transition={{
                duration: motionSettings.duration.fast,
                ease: motionSettings.easing.smooth,
              }}
            />
          )}
        </motion.a>
      ));
    return (
      <header
        data-site-navigation
        className="template-navigation fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/90 backdrop-blur-md"
      >
        <nav
          className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 lg:px-8"
          aria-label={"Main navigation"}
        >
          <a
            href={pageHref("index", config.locale ?? "en")}
            className="flex shrink-0 items-center gap-3 text-lg font-semibold text-white"
          >
            <img
              src="./assets/logo.webp"
              alt=""
              width="1112"
              height="764"
              className="h-9 w-[52px] bg-white object-contain"
            />
            <span className="navigation-brand">
              LASER <span className="font-normal">DGA</span>{" "}
              <small>Transformer monitoring</small>
            </span>
          </a>
          <div
            className="desktop-nav hidden items-center gap-6 lg:flex"
            data-testid="template-desktop-nav"
          >
            {items()}
          </div>
          <div className="flex items-center gap-3">
            <a
              href={pageHref("contacts", config.locale ?? "en")}
              className="hidden min-h-11 items-center rounded-md bg-white px-5 text-sm font-medium text-black hover:bg-neutral-200 lg:inline-flex"
            >
              {"Contact the team"}
            </a>
            <button
              ref={toggle}
              type="button"
              className="menu-button grid h-11 w-11 place-items-center text-white lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="template-mobile-menu"
            >
              <MenuIcon close={open} />
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              id="template-mobile-menu"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                closed: {
                  opacity: 0,
                  y: reduceMenu ? 0 : -motionSettings.distance.sm,
                },
                open: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    staggerChildren: reduceMenu ? 0 : motionSettings.stagger,
                  },
                },
              }}
              transition={{
                duration: reduceMenu
                  ? motionSettings.duration.fallback
                  : motionSettings.duration.normal,
                ease: motionSettings.easing.smooth,
              }}
              className="template-menu border-t border-neutral-800 bg-black px-5 pb-5 lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col">
                {items(true)}
                <a
                  className="mt-3 rounded bg-[#c51b25] px-5 py-3 text-center text-sm text-white"
                  href={pageHref("contacts", config.locale ?? "en")}
                  onClick={() => setOpen(false)}
                >
                  {"Contact the team"}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    );
  },
);
Navigation.displayName = "Navigation";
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

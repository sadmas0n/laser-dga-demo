import React from "react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";
import { enforceEnglish } from "@/src/english-only";
import { installApprovedMotion } from "@/src/approved-motion.js";
import { motionTokens as motionSettings } from "@/lib/motion-tokens";
import { clsx } from "clsx";
import { siteLinks, pageHref } from "@/src/site-navigation";
import type { TemplateConfig } from "./template-types";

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
type NavigationConfig = Pick<
  TemplateConfig,
  "locale" | "links" | "brand" | "secondaryAction" | "onLocaleChange"
>;

export function Navigation({ config }: { config: NavigationConfig }) {
  const [open, setOpen] = React.useState(false);
  const reduceMenu = useReducedMotion();
  const toggle = React.useRef<HTMLButtonElement>(null);
  React.useEffect(enforceEnglish, []);
  React.useEffect(() => installApprovedMotion(), []);
  React.useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  React.useEffect(() => {
    const media = matchMedia("(min-width: 1024px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    const dismiss = () => setOpen(false);
    window.addEventListener("site-menu-close", dismiss);
    media.addEventListener("change", resize);
    return () => {
      window.removeEventListener("site-menu-close", dismiss);
      media.removeEventListener("change", resize);
    };
  }, []);
  const links: NonNullable<TemplateConfig["links"]> =
    config.links ?? siteLinks(config.locale ?? "en");
  const items = (mobile = false) =>
    links.map((link) => (
      <m.a
        key={link.href}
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
        className={clsx(
          "text-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500",
          mobile ? "py-3" : "py-2",
          link.active
            ? "text-white underline decoration-[#e31b23] underline-offset-8"
            : "text-neutral-300",
        )}
      >
        {link.label}
        {!mobile && (
          <m.span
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
      </m.a>
    ));
  return (
    <LazyMotion features={domAnimation} strict>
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
            <m.div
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
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}

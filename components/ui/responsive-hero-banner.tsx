"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import "@/src/responsive-hero.css";

export interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
}
export interface Partner {
  logoUrl: string;
  href: string;
  name?: string;
}
export interface ResponsiveHeroBannerProps {
  logoUrl?: string;
  backgroundImageUrl?: string;
  navLinks?: NavLink[];
  ctaButtonText?: string;
  ctaButtonHref?: string;
  badgeText?: string;
  badgeLabel?: string;
  showBadge?: boolean;
  productImage?: { src: string; alt: string; width: number; height: number };
  title?: string;
  titleLine2?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  secondaryIcon?: "play" | "arrow";
  partnersTitle?: string;
  partners?: Partner[];
  supportingText?: string;
  showNavigation?: boolean;
  titleId?: string;
  brandName?: string;
}

const DEFAULT_NAV: NavLink[] = [
  { label: "Home", href: "#home", isActive: true },
  { label: "Missions", href: "#missions" },
  { label: "Destinations", href: "#destinations" },
  { label: "Technology", href: "#technology" },
  { label: "Book Flight", href: "#booking" },
];
const DEFAULT_PARTNERS: Partner[] = [
  {
    logoUrl:
      "https://cdn.21st.dev/assets/mirror/96/964eca0b0415aebc2718799b530b39d6f552b39634f3fb2072e769df17c6668f.png",
    href: "#partners",
  },
  {
    logoUrl:
      "https://cdn.21st.dev/assets/mirror/90/900ad16bdb8bd723836996d2283c47420e719ba8c9a4f7d24ff67e59056e88fe.png",
    href: "#partners",
  },
  {
    logoUrl:
      "https://cdn.21st.dev/assets/mirror/1b/1b66b155997cb81da3bdabeb8da22771b07f4ac5273d6a19d629c77cf75a861f.png",
    href: "#partners",
  },
  {
    logoUrl:
      "https://cdn.21st.dev/assets/mirror/cb/cb112906d9fa8a57380201b1385c5534075020542dab48d5f29f2e35a3e19bc1.png",
    href: "#partners",
  },
  {
    logoUrl:
      "https://cdn.21st.dev/assets/mirror/f6/f68e2933c2f24ef4b28fb81328350831eb56bf42244dee50e2b7f6efd7497783.png",
    href: "#partners",
  },
];

function Arrow({ play = false }: { play?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={play ? "m8 5 11 7-11 7V5Z" : "M5 12h14m-7-7 7 7-7 7"} />
    </svg>
  );
}

export default function ResponsiveHeroBanner({
  logoUrl = "https://cdn.21st.dev/assets/mirror/c4/c4d5f159140e3ccc35a8bd4f043453cb9e2692f700206e43855ff598c171b924.png",
  backgroundImageUrl = "https://cdn.21st.dev/assets/mirror/a8/a8cf38f65f7315f95eba8c803c4a80a9d78cb2ea36fbfee49828396e4a0b9737.jpg",
  navLinks = DEFAULT_NAV,
  ctaButtonText = "Reserve Seat",
  ctaButtonHref = "#booking",
  badgeLabel = "New",
  badgeText = "First Commercial Flight to Mars 2026",
  showBadge = true,
  productImage,
  title = "Journey Beyond Earth",
  titleLine2 = "Into the Cosmos",
  description = "Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable.",
  primaryButtonText = "Book Your Journey",
  primaryButtonHref = "#booking",
  secondaryButtonText = "Watch Launch",
  secondaryButtonHref = "#launch",
  secondaryIcon = "play",
  partnersTitle = "Partnering with leading space agencies worldwide",
  partners = DEFAULT_PARTNERS,
  supportingText,
  showNavigation = true,
  titleId,
  brandName = "Home",
}: ResponsiveHeroBannerProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const generatedId = useId();
  const menuId = `${generatedId}-menu`;
  const headingId = titleId ?? `${generatedId}-title`;
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobileMenuOpen]);
  useEffect(() => {
    const media = matchMedia("(min-width: 768px)");
    const close = () => {
      if (media.matches) setMobileMenuOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  const links = navLinks.map((link) => (
    <a
      key={`${link.href}-${link.label}`}
      href={link.href}
      aria-current={link.isActive ? "page" : undefined}
      onClick={() => setMobileMenuOpen(false)}
    >
      {link.label}
    </a>
  ));
  return (
    <section
      className={
        productImage
          ? "responsive-hero responsive-hero-product"
          : "responsive-hero"
      }
      aria-labelledby={headingId}
    >
      <img
        src={backgroundImageUrl}
        alt=""
        aria-hidden="true"
        className="responsive-hero-background"
        width="1600"
        height="900"
        fetchPriority="high"
        decoding="async"
      />
      <div className="responsive-hero-scrim" aria-hidden="true" />
      {showNavigation && (
        <header className="responsive-hero-navigation">
          <a href={navLinks[0]?.href ?? "#home"} aria-label={brandName}>
            <img src={logoUrl} alt="" width="100" height="40" />
          </a>
          <nav
            className="responsive-hero-desktop"
            aria-label="Banner navigation"
          >
            {links}
            <a className="responsive-hero-nav-cta" href={ctaButtonHref}>
              {ctaButtonText}
              <Arrow />
            </a>
          </nav>
          <button
            ref={toggle}
            type="button"
            className="responsive-hero-menu-toggle"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-expanded={mobileMenuOpen}
            aria-controls={menuId}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path
                d={
                  mobileMenuOpen
                    ? "m6 6 12 12M18 6 6 18"
                    : "M4 5h16M4 12h16M4 19h16"
                }
              />
            </svg>
          </button>
          <nav
            id={menuId}
            className="responsive-hero-mobile"
            hidden={!mobileMenuOpen}
            aria-label="Banner mobile navigation"
          >
            {links}
            <a href={ctaButtonHref} onClick={() => setMobileMenuOpen(false)}>
              {ctaButtonText}
            </a>
          </nav>
        </header>
      )}
      <div className="responsive-hero-content">
        {showBadge && (
          <div className="responsive-hero-badge animate-fade-slide-in-1">
            <span>{badgeLabel}</span>
            <span>{badgeText}</span>
          </div>
        )}
        <div className="responsive-hero-intro">
          <h1
            id={headingId}
            tabIndex={-1}
            className="font-instrument-serif animate-fade-slide-in-2"
          >
            {title} <span>{titleLine2}</span>
          </h1>
          <p className="responsive-hero-description animate-fade-slide-in-3">
            {description}
          </p>
          {supportingText && (
            <p className="responsive-hero-supporting animate-fade-slide-in-3">
              {supportingText}
            </p>
          )}
        </div>
        {productImage && (
          <img
            className="responsive-hero-instrument"
            {...productImage}
            fetchPriority="high"
            decoding="async"
          />
        )}
        <div className="responsive-hero-actions animate-fade-slide-in-4">
          <a className="responsive-hero-primary" href={primaryButtonHref}>
            {primaryButtonText}
            <Arrow />
          </a>
          <a className="responsive-hero-secondary" href={secondaryButtonHref}>
            {secondaryButtonText}
            <Arrow play={secondaryIcon === "play"} />
          </a>
        </div>
        {partners.length > 0 && (
          <div className="responsive-hero-partners" id="partners">
            <p>{partnersTitle}</p>
            <div>
              {partners.map((partner, index) => (
                <a
                  key={partner.logoUrl}
                  href={partner.href}
                  aria-label={partner.name ?? `Partner ${index + 1}`}
                >
                  <img
                    src={partner.logoUrl}
                    alt=""
                    width="120"
                    height="36"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

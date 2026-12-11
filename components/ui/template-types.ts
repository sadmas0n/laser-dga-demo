import type React from "react";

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

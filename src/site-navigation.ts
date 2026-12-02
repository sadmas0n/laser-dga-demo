export type Locale = "en" | "ru";
export const pageHref = (page: string, locale: Locale) => `./${page}.html`;
export function siteLinks(locale: Locale, active = "") {
  return [
    {
      label: "Laser DGA",
      href: pageHref("index", locale) + "#product",
      active: active === "index",
    },
    {
      label: "Technology",
      href: pageHref("technology", locale),
      active: active === "technology",
    },
    {
      label: "About us",
      href: pageHref("about", locale),
      active: active === "about",
    },
    {
      label: "Contacts",
      href: pageHref("contacts", locale),
      active: active === "contacts",
    },
    {
      label: "TCIM MAYAK",
      href: pageHref("tcim-mayak", locale),
      active: active === "tcim-mayak",
    },
  ];
}

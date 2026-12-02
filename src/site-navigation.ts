export type Locale = "en" | "ru";
export const pageHref = (page: string, locale: Locale) =>
  `./${page}.html${locale === "ru" ? "?lang=ru" : ""}`;
export function siteLinks(locale: Locale, active = "") {
  return [
    {
      label: "Laser DGA",
      href: pageHref("index", locale) + "#product",
      active: active === "index",
    },
    {
      label: locale === "ru" ? "Технология" : "Technology",
      href: pageHref("technology", locale),
      active: active === "technology",
    },
    {
      label: locale === "ru" ? "О нас" : "About us",
      href: pageHref("about", locale),
      active: active === "about",
    },
    {
      label: locale === "ru" ? "Контакты" : "Contacts",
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

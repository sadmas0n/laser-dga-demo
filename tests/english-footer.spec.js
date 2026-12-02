import { test, expect } from "@playwright/test";
import { waitForMotion } from "./motion-helpers";
test("all seven pages use English and share the supplied footer, including legacy URLs", async ({
  page,
}) => {
  for (const route of [
    "index",
    "technology",
    "about",
    "contacts",
    "tcim-mayak",
    "template-demo",
    "motion-preview",
  ]) {
    await page.goto(`${route}.html?lang=ru`);
    await page.locator(".site-footer").waitFor();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(new URL(page.url()).searchParams.has("lang")).toBe(false);
    expect(await page.locator("body").innerText()).not.toMatch(/[А-Яа-яЁё]/);
    await expect(page.locator("#language")).toHaveCount(0);
    const footer = page.locator(".site-footer");
    await expect(footer.locator("nav a")).toHaveCount(5);
    await expect(
      footer.getByRole("link", { name: "market@laser-dga.com", exact: true }),
    ).toHaveAttribute("href", "mailto:market@laser-dga.com");
    for (const link of await footer.locator("a").all())
      expect(await link.getAttribute("href")).not.toBe("#");
  }
  await page.goto("index.html");
  await page.locator("#technology").scrollIntoViewIfNeeded();
  await waitForMotion(page);
  await expect(page.locator("#technology")).toHaveCSS(
    "background-color",
    "rgb(0, 0, 0)",
  );
  await expect(page.locator("#technology h2")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await page.screenshot({
    path: "docs/screenshots/black-technology-desktop.png",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#technology").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: "docs/screenshots/black-technology-mobile.png",
  });
  await page.locator(".site-footer #privacy-button").click();
  await expect(page.locator("#information-dialog")).toBeVisible();
  await page.keyboard.press("Escape");
});
test.describe("Touch menu", { testIsolation: true }, () => {
  test.use({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  test("rapid taps settle and navigation remains available", async ({
    page,
  }) => {
    await page.goto("index.html");
    const menu = page.locator(".menu-button");
    await menu.tap();
    await menu.tap();
    await menu.tap();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await waitForMotion(page);
    await expect(page.locator("#template-mobile-menu a")).toHaveCount(6);
    await page
      .locator('#template-mobile-menu a[href="./tcim-mayak.html"]')
      .tap();
    await expect(page).toHaveURL(/tcim-mayak.html$/);
  });
});

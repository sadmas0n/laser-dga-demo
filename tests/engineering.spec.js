import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";

const specifications = JSON.parse(await fs.readFile(new URL("../src/data/specifications.json", import.meta.url), "utf8"));

test("the first screen shows the analyzer beside the desktop copy and below the phone description", async ({ page }) => {
  await page.goto("./");
  await page.locator("[data-site-navigation]").waitFor();
  const hero = page.locator(".responsive-hero");
  const image = hero.getByRole("img", { name: "Laser DGA online dissolved gas analyzer" });
  await expect(image).toHaveAttribute("src", "./assets/device.webp");
  await image.evaluate(img => img.decode());
  await expect(hero.locator(".responsive-hero-badge")).toHaveCount(0);
  const movedText = "Laser-based gas analysis. Intelligent diagnostics. Know your transformer's condition. Stay ahead of failure.";
  await expect(page.getByText(movedText, { exact: true })).toHaveCount(1);
  await expect(page.locator("#product .product-information")).toContainText(movedText);
  await expect(page.locator(".responsive-hero-background")).toHaveAttribute("src", "./assets/substation-960.webp");
  for (const [width, height] of [[1440, 900], [390, 844], [320, 568]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    await expect(image).toBeInViewport({ ratio: 1 });
    const instrument = await image.boundingBox();
    const description = await hero.locator(".responsive-hero-description").boundingBox();
    if (width >= 768) {
      expect(instrument.x).toBeGreaterThanOrEqual(description.x + description.width);
    } else {
      expect(instrument.y).toBeGreaterThanOrEqual(description.y + description.height);
    }
  }
  await expect(page.locator("#product-instrument img")).toHaveAttribute("src", "./assets/device.webp");
  await expect(page.getByRole("link", { name: "Discuss your installation" })).toHaveAttribute("href", "./contacts.html");
  await expect(page.locator(".instrument-notes")).toBeVisible();
  await expect(page.locator(".technology-section")).toHaveCSS("background-color", "rgb(0, 0, 0)");
});

test("mobile technical tables preserve every value and support keyboard disclosure", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const groups = page.locator(".specification-group");
  await expect(groups).toHaveCount(specifications.length);
  for (const [index, spec] of specifications.entries()) {
    const original = await page.request.get(`./assets/redrawn/${spec.original}.svg`);
    const svgText = await page.evaluate(svg => new DOMParser().parseFromString(svg, "image/svg+xml").documentElement.textContent.replace(/\s+/g, ""), await original.text());
    for (const value of spec.rows.flat()) expect(svgText).toContain(value.replace(/\s+/g, ""));
    const group = groups.nth(index);
    if (index > 0) {
      await group.locator(":scope > summary").focus();
      await page.keyboard.press("Enter");
    }
    await expect(group).toHaveAttribute("open", "");
    const cells = group.locator("tbody tr");
    await expect(cells).toHaveCount(spec.rows.length);
    for (const [row, values] of spec.rows.entries()) {
      expect(await cells.nth(row).locator("th,td").allTextContents()).toEqual(values);
    }
    const font = await group.locator("td").first().evaluate(e => parseFloat(getComputedStyle(e).fontSize));
    expect(font).toBeGreaterThanOrEqual(14);
    const scroll = group.locator(".specification-scroll");
    await expect(scroll).toHaveAttribute("tabindex", "0");
    expect(await scroll.evaluate(e => e.scrollWidth > e.clientWidth)).toBe(true);
    await group.locator(".original-document > summary").click();
    await expect(group.locator("img")).toHaveAttribute("src", `./assets/redrawn/${spec.original}.svg`);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("the diagnostic workflow follows the selected gas and period", async ({ page }) => {
  await page.goto("./");
  await page.locator('button[data-gas="CO2"]').click();
  await expect(page.locator("#workflow-measurement")).toHaveText("CO2 · 24.7 ppm");
  await page.locator('button[data-period="7"]').click();
  await expect(page.locator("#workflow-period")).toContainText("7");
  await expect(page.locator(".health-badge.status-normal")).toHaveCSS("color", "rgb(33, 97, 61)");
  await page.locator('.diagnostic-workflow a').click();
  await expect(page.locator("#recommendations")).toBeVisible();
});

import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
test("original image inventory is represented apart from explicitly removed branding", async ({
  page,
}) => {
  const inventory = JSON.parse(
    await fs.readFile("docs/content-image-map.json", "utf8"),
  );
  expect(inventory).toHaveLength(40);
  expect(new Set(inventory.map((x) => x.sourceURL)).size).toBe(31);
  for (const route of [
    "index",
    "technology",
    "about",
    "tcim-mayak",
    "contacts",
  ]) {
    await page.goto(`${route}.html`);
    await page.locator(".site-footer").waitFor();
    for (const item of inventory.filter(
      (x) => x.localPage === route && !x.excludedByUser,
    )) {
      await expect(
        page.locator(`img[src="./${item.asset}"]`).first(),
        item.sourceURL,
      ).toHaveCount(1);
      expect((await fs.stat("public/" + item.asset)).size).toBeGreaterThan(0);
    }
  }
  await page.goto("index.html");
  await expect(page.locator("#source-specifications .data-figure")).toHaveCount(
    5,
  );
  await expect(page.locator("#source-monitoring .data-figure")).toHaveCount(4);
  await expect(page.locator(".source-statistics strong")).toHaveText([
    "70%",
    "5%",
    "19%",
  ]);
  for (const topic of [
    "60%",
    "circuit breakers",
    "ExoMars 2022",
    "three transformers",
  ])
    await expect(page.locator("main")).toContainText(topic);
});

test("original animations display inline and respect reduced motion", async ({
  page,
}) => {
  for (const reduced of ["no-preference", "reduce"]) {
    await page.emulateMedia({ reducedMotion: reduced });
    await page.goto("index.html");
    const image = page.locator("#source-monitoring picture img").first();
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((i) => i.decode());
    expect(await image.evaluate((i) => i.currentSrc)).toContain(
      reduced === "reduce"
        ? "gas-analysis-preview.webp"
        : "gas-analysis-animated.webp",
    );
    await image.click();
    await expect(page.locator(".data-viewer")).toHaveCount(0);
  }
});

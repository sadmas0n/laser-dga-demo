import { test, expect } from "@playwright/test";

test("the MAYAK overview reserves the same space before and after a delayed image load", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  let release;
  const pending = new Promise((resolve) => {
    release = resolve;
  });
  await page.route("**/assets/mayak/overview.webp", async (route) => {
    await pending;
    await route.continue();
  });
  try {
    await page.goto("tcim-mayak.html", { waitUntil: "domcontentloaded" });
    const overview = page.getByRole("img", {
      name: "Laser DGA and MAYAK: hardware and software working together. Manufacturer illustration.",
      exact: true,
    });
    await expect(overview).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const before = await overview.boundingBox();
    expect(await overview.evaluate((image) => image.complete)).toBe(false);
    release();
    await overview.evaluate((image) => image.decode());
    const after = await overview.boundingBox();
    expect(Math.abs(after.height - before.height)).toBeLessThan(1);
    expect(Math.abs(after.width - before.width)).toBeLessThan(1);
  } finally {
    release();
  }
});

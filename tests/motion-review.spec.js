import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";

test("all motion proposals can be replayed and reviewed on desktop and phone", async ({
  page,
}) => {
  const errors = [],
    failed = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("requestfailed", (r) => failed.push(r.url()));
  await fs.mkdir("docs/screenshots", { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("motion-preview.html");
    await expect(page.locator(".motion-review-card")).toHaveCount(12);
    for (let i = 0; i < 12; i++) {
      const card = page.locator(".motion-review-card").nth(i);
      await card
        .getByRole("button", { name: `Replay example ${i + 1}`, exact: true })
        .click();
      await card.getByRole("button", { name: "Approved", exact: true }).click();
    }
    await expect(page.getByText("Reviewed: 12 of 12")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(a.violations).toEqual([]);
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download decisions" }).click();
    expect((await download).suggestedFilename()).toBe(
      "laser-dga-motion-review.txt",
    );
    await page.screenshot({
      path: `docs/screenshots/motion-review-${width}.png`,
      fullPage: true,
    });
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test.describe("Motion proposals with normal motion", () => {
  test.use({ reducedMotion: "no-preference" });
  test("the hero animates after replay and stops for reduced motion", async ({
    page,
  }) => {
    await page.goto("motion-preview.html");
    await page.locator("#motion-01 .review-replay").click();
    await expect
      .poll(() =>
        page
          .locator("#motion-01")
          .evaluate((e) =>
            e
              .getAnimations({ subtree: true })
              .some((a) => a.playState === "running"),
          ),
      )
      .toBe(true);
    await page.getByLabel("Reduce motion").check();
    await page.locator("#motion-01 .review-replay").click();
    const transform = await page
      .locator("#motion-01 .sample-hero h3")
      .evaluate((e) => getComputedStyle(e).transform);
    expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(transform);
    await page.getByLabel("Playback speed").selectOption("0.5");
    await page.locator("#motion-08 .review-replay").click();
    await expect(
      page.locator("#motion-08 .sample-chart-label strong"),
    ).toContainText("24.7");
    await page.getByLabel("Reduce motion").uncheck();
    await page.getByLabel("Playback speed").selectOption("1");
    for (let i = 1; i <= 12; i++)
      await page
        .locator(`#motion-${String(i).padStart(2, "0")} .review-replay`)
        .click();
  });
});

test("data and photographs have their source colors and gas series have distinct hues", async ({
  page,
}) => {
  await page.goto("./");
  await page.locator("[data-site-navigation]").waitFor();
  await expect(page.locator(".template-image-inspect img")).toHaveCSS(
    "filter",
    "none",
  );
  const colors = [];
  for (const gas of ["CH4", "CO2", "CO"]) {
    await page.locator(`button[data-gas="${gas}"]`).click();
    colors.push(
      await page
        .locator("#chart-line")
        .evaluate((e) => getComputedStyle(e).stroke),
    );
  }
  expect(new Set(colors).size).toBe(3);
  await page.goto("about.html");
  await page.locator(".data-figure-preview img").first().waitFor();
  for (const image of await page.locator(".data-figure-preview img").all())
    await expect(image).toHaveCSS("filter", "none");
});

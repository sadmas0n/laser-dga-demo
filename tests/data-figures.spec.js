import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";

test("data images support zoom, native size, keyboard, focus return and an accessible mobile dialog", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await fs.mkdir("docs/screenshots", { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("technology.html?lang=ru");
    const trigger = page.locator(".data-figure-preview").first();
    await trigger.click();
    const dialog = page.locator(".data-viewer");
    const img = dialog.locator("img");
    await expect(dialog).toBeVisible();
    await img.evaluate((i) => i.decode());
    await page.evaluate(() => new Promise(requestAnimationFrame));
    const initial = await img.evaluate((i) => i.getBoundingClientRect().width);
    await dialog
      .getByRole("button", { name: "Увеличить", exact: true })
      .click();
    await expect
      .poll(() => img.evaluate((i) => i.getBoundingClientRect().width))
      .toBeGreaterThan(initial);
    await page.keyboard.press("+");
    await page.keyboard.press("+");
    await page.keyboard.press("+");
    await expect(
      dialog.getByRole("button", { name: "Увеличить", exact: true }),
    ).toBeDisabled();
    expect(
      await dialog
        .locator(".data-viewer-viewport")
        .evaluate((e) => e.scrollWidth > e.clientWidth),
    ).toBe(true);
    await dialog.getByRole("button", { name: "Исходный размер" }).click();
    expect(
      await img.evaluate(
        (i) => Math.abs(i.getBoundingClientRect().width - i.naturalWidth) < 2,
      ),
    ).toBe(true);
    await dialog.getByRole("button", { name: "Вписать", exact: true }).click();
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(a.violations).toEqual([]);
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press("Tab");
      expect(
        await page.evaluate(
          () => !!document.activeElement?.closest(".data-viewer"),
        ),
      ).toBe(true);
    }
    await page.screenshot({
      path: `docs/screenshots/data-viewer-${width}.png`,
    });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(dialog.locator("img")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test("full resolution originals load on inspection and the data palette remains grayscale", async ({
  page,
}) => {
  const originals = [];
  page.on("request", (r) => {
    if (r.url().includes("/data-originals/")) originals.push(r.url());
  });
  await page.goto("tcim-mayak.html?lang=ru");
  await page.locator("#advantages h2").first().waitFor();
  expect(originals).toEqual([]);
  await page.locator(".template-image-inspect").click();
  const image = page.locator(".data-viewer img");
  await image.evaluate((i) => i.decode());
  expect(await image.evaluate((i) => i.naturalWidth)).toBe(3512);
  expect(
    originals.some((u) => u.endsWith("/data-originals/overview.webp")),
  ).toBe(true);
  await expect(image).toHaveCSS("filter", "grayscale(1)");
  await page.keyboard.press("Escape");
  await page.goto("contacts.html?lang=ru");
  await page.locator(".data-figure-preview").click();
  await page.locator(".data-viewer img").evaluate((i) => i.decode());
  expect(
    await page.locator(".data-viewer img").evaluate((i) => i.naturalWidth),
  ).toBe(2560);
});

test("measurement values and the original MAYAK recommendation are readable text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("about.html?lang=ru");
  const rows = page.locator(".data-table tbody tr");
  await expect(rows).toHaveCount(6);
  expect(await rows.allTextContents()).toEqual([
    "CO349.911.83.36%340",
    "CO₂875.329.03.32%1100",
    "CH₄37.91.23.04%36",
    "C₂H₆10.90.98.3%8.3",
    "C₂H₄2.00.2914.5%0",
    "C₂H₂0.530.047.3%0",
  ]);
  await expect(page.locator(".data-measurement-mobile")).toBeVisible();
  await expect(page.locator(".data-mini-card")).toHaveCount(6);
  await expect(page.locator(".data-mini-card").first()).toContainText("349.9");
  await page.goto("tcim-mayak.html?lang=ru");
  await expect(page.locator(".data-summary")).toContainText("T1");
  await expect(page.locator(".data-summary time")).toHaveText(
    "2024-06-03 11:00:00",
  );
  await expect(page.locator(".data-summary li")).toHaveCount(3);
  await page.goto("./");
  await expect(page.locator(".dashboard")).toHaveCSS("transform", "none");
  expect(
    parseFloat(
      await page
        .locator(".y-axis")
        .evaluate((e) => getComputedStyle(e).fontSize),
    ),
  ).toBeGreaterThanOrEqual(13);
});

import { test, expect } from "@playwright/test";
test("images fit their sections and cannot open a detail viewer", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "index",
      "technology",
      "about",
      "tcim-mayak",
      "contacts",
    ]) {
      await page.goto(route + ".html");
      await page.locator(".site-footer").waitFor();
      await expect(
        page.locator("[data-figure-src],.data-figure-action,.data-viewer"),
      ).toHaveCount(0);
      await expect(
        page.locator(
          ".data-figure button,.template-image-inspect:is(button,a)",
        ),
      ).toHaveCount(0);
      for (const image of await page.locator(".data-figure img").all()) {
        await image.evaluate((i) => {
          i.loading = "eager";
          return i.decode();
        });
        expect(
          await image.evaluate(
            (i) =>
              i.getBoundingClientRect().width <=
              i.closest("figure").getBoundingClientRect().width + 1,
          ),
        ).toBe(true);
      }
      await page
        .locator(".data-figure img,.template-image-inspect img")
        .first()
        .click();
      await expect(page.locator(".data-viewer")).toHaveCount(0);
    }
  }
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

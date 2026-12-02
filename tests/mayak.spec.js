import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";

test("TCIM MAYAK is a real page in the original navigation order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("./");
  await expect(page.locator(".desktop-nav a")).toHaveText([
    "Laser DGA",
    "Technology",
    "About us",
    "Contacts",
    "TCIM MAYAK",
  ]);
  await page.locator('.desktop-nav a[href="./tcim-mayak.html"]').click();
  await expect(page).toHaveURL(/tcim-mayak\.html$/);
  await expect(page.locator("h1")).toHaveText("TCIM MAYAK");
  await expect(page.locator('[aria-current="page"]')).toHaveText("TCIM MAYAK");
  expect(
    await page
      .locator(".mayak-article > section")
      .evaluateAll((elements) => elements.map((element) => element.id)),
  ).toEqual([
    "response",
    "requirements",
    "offline",
    "prediction",
    "combination",
  ]);
  await expect(page.locator("#advantages h2")).toHaveCount(5);
  await expect(page.locator(".mayak-article img")).toHaveCount(4);
  await expect(page.locator("#prediction")).toContainText("About 90%");
  await expect(page.locator("#combination li")).toHaveCount(9);
  await page.reload();
  await expect(page.locator("h1")).toHaveText("TCIM MAYAK");
});

test("TCIM MAYAK supports Russian, mobile navigation and original image enlargement", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("tcim-mayak.html?lang=ru");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.locator("#offline h2")).toHaveText(
    "Важность офлайн-данных",
  );
  await page.getByRole("button", { name: "Открыть меню", exact: true }).click();
  await expect(page.locator("#template-mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#template-mobile-menu")).toHaveCount(0);
  await page.locator(".mayak-figure button").first().click();
  await expect(page.locator("dialog")).toBeVisible();
  await expect(page.locator("dialog img")).toHaveAttribute(
    "src",
    "./assets/mayak/diagnostics.webp",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
  await page
    .getByRole("button", { name: "RU: переключить на английский" })
    .click();
  await expect(page.locator("#offline h2")).toHaveText(
    "Importance of offline data",
  );
});

test("React pages fit mobile, tablet and desktop in both languages", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "tcim-mayak.html",
      "tcim-mayak.html?lang=ru",
      "template-demo.html",
    ]) {
      await page.goto(route);
      await page.locator("h1").waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) {
          image.loading = "eager";
          await image.decode();
        }
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${width} ${route}`,
      ).toBe(true);
      const bad = await page.locator("h1,h2,h3,p").evaluateAll((elements) =>
        elements
          .filter((element) => {
            const r = element.getBoundingClientRect();
            return (
              r.width > 0 &&
              (r.right > innerWidth + 2 ||
                r.left < -2 ||
                element.scrollWidth > element.clientWidth + 2)
            );
          })
          .map((element) => element.textContent),
      );
      expect(bad, `${width} ${route}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

test("new React pages have self-hosted assets, strict CSP and no accessibility violations", async ({
  page,
}) => {
  const errors = [],
    failed = [],
    external = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) failed.push(response.url());
  });
  page.on("request", (request) => {
    if (!request.url().startsWith("http://127.0.0.1:4175/"))
      external.push(request.url());
  });
  const reports = [];
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of [
      "tcim-mayak.html",
      "tcim-mayak.html?lang=ru",
      "template-demo.html",
    ]) {
      await page.goto(route);
      await page.locator("h1").waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) {
          image.loading = "eager";
          await image.decode();
        }
      });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      reports.push({ viewport, route, violations: result.violations });
      expect(
        await page
          .locator('meta[http-equiv="Content-Security-Policy"]')
          .getAttribute("content"),
      ).not.toContain("unsafe-");
    }
  }
  await fs.mkdir("docs/research", { recursive: true });
  await fs.writeFile(
    "docs/research/react-accessibility.json",
    JSON.stringify(reports, null, 2),
  );
  for (const report of reports)
    expect(
      report.violations,
      `${report.viewport.width} ${report.route}`,
    ).toEqual([]);
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
  expect(external).toEqual([]);
});

test("capture the dedicated page and supplied component demo", async ({
  page,
}) => {
  await fs.mkdir("docs/screenshots", { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [name, route] of [
      ["mayak", "tcim-mayak.html?lang=ru"],
      ["template", "template-demo.html"],
    ]) {
      await page.goto(route);
      await page.locator("h1").waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) {
          image.loading = "eager";
          await image.decode();
        }
      });
      await page.screenshot({
        path: `docs/screenshots/${name}-${width}.png`,
        fullPage: true,
      });
    }
  }
});

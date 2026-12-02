import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import { waitForMotion } from "./motion-helpers";

test("each menu destination is a standalone page and keeps the selected language", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, title, count] of [
      ["technology", "Technology", 7],
      ["about", "About us", 4],
      ["contacts", "Contact us", 1],
    ]) {
      await page.goto("./");
      if (width === 390) await page.locator(".menu-button").click();
      await page
        .locator(
          `${width === 390 ? "#template-mobile-menu" : ".desktop-nav"} a[href="./${route}.html"]`,
        )
        .first()
        .click();
      await expect(page).toHaveURL(new RegExp(`${route}\\.html$`));
      await expect(page.locator("h1")).toHaveText(title);
      await expect(page.locator(".information-content img")).toHaveCount(count);
      await page.reload();
      await expect(page.locator("h1")).toHaveText(title);
      await page.getByRole("button", { name: "EN: Switch to Russian" }).click();
      await expect(page.locator("html")).toHaveAttribute("lang", "ru");
      await expect(
        page.locator('[data-testid="template-desktop-nav"] a').first(),
      ).toHaveAttribute("href", "./index.html?lang=ru#product");
    }
  }
});

test("new pages have no overflow, accessibility errors, external calls or missing images", async ({
  page,
}) => {
  const errors = [],
    failed = [],
    external = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("requestfailed", (r) => failed.push(r.url()));
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:4175/") &&
      !r.url().startsWith("data:")
    )
      external.push(r.url());
  });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["technology", "about", "contacts"]) {
      for (const lang of ["en", "ru"]) {
        await page.goto(`${route}.html?lang=${lang}`);
        await page.locator("h1").waitFor();
        await page.evaluate(async () => {
          await document.fonts.ready;
          for (const img of document.images) {
            img.loading = "eager";
            await img.decode();
          }
        });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        if (width === 390 || width === 1440) {
          await waitForMotion(page);
          const a = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
          expect(a.violations).toEqual([]);
        }
      }
    }
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
  expect(external).toEqual([]);
});

test("contact form previews hostile input as text and offers a fixed email recipient", async ({
  page,
}) => {
  await page.goto("contacts.html?lang=ru");
  await page.locator("#contact-name").fill("Test person");
  await page.locator("#contact-email").fill("test@example.com");
  await page
    .locator("#contact-message")
    .fill("<img src=x onerror=alert(1)>\n&bcc=wrong@example.com");
  await page.getByRole("button", { name: "Подготовить сообщение" }).click();
  await expect(page.locator(".contact-draft pre")).toContainText("<img");
  await expect(page.locator(".contact-draft img")).toHaveCount(0);
  const href = await page.locator(".contact-draft a").getAttribute("href");
  expect(href).toMatch(/^mailto:market@laser-dga.com\?subject=/);
  expect(href).not.toContain("&bcc=");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Скачать текст письма" }).click();
  expect((await download).suggestedFilename()).toBe("laser-dga-enquiry.txt");
  await page.getByRole("button", { name: "Очистить", exact: true }).click();
  await expect(page.locator(".contact-draft")).toHaveCount(0);
  await expect(page.locator("#contact-message")).toHaveValue("");
});

test("the actual home hero uses the React template and a white background", async ({
  page,
}) => {
  await fs.mkdir("docs/screenshots", { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await expect(page.locator("#home-hero .template-hero > a")).toHaveText(
      "Explore Laser DGA",
    );
    await page.locator("#language").click();
    await expect(page.locator("#home-hero h1")).toContainText("Надёжная сеть.");
    const backgrounds = await page
      .locator(".template-hero,.technology-section,.contact-section")
      .evaluateAll((els) =>
        els.map((e) => getComputedStyle(e).backgroundColor),
      );
    for (const value of backgrounds)
      expect(["rgb(255, 255, 255)", "rgb(250, 250, 250)"]).toContain(value);
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const img of document.images) {
        img.loading = "eager";
        await img.decode();
      }
    });
    await page.screenshot({
      path: `docs/screenshots/home-light-${width}.png`,
      fullPage: true,
    });
    for (const route of ["technology", "about", "contacts"]) {
      await page.goto(`${route}.html?lang=ru`);
      await page.locator("h1").waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const img of document.images) {
          img.loading = "eager";
          await img.decode();
        }
      });
      await page.screenshot({
        path: `docs/screenshots/${route}-${width}.png`,
        fullPage: true,
      });
    }
  }
});

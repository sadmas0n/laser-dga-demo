import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import { waitForMotion } from "./motion-helpers";

test("English and legacy URLs fit phone, tablet and desktop viewports", async ({
  page,
}) => {
  const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await page.evaluate(() => document.fonts.ready);
    for (const language of ["en", "ru"]) {
      if (language === "ru") await expect(page.locator("#language")).toHaveCount(0);
      expect(await page.locator("html").getAttribute("lang")).toBe("en");
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "h1,h2,h3,p,.hero-actions,.gas-tabs,.gas-strip,.header",
          ),
        ]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.width > 0 &&
              (r.right > innerWidth + 1 ||
                r.left < -1 ||
                el.scrollWidth > el.clientWidth + 2)
            );
          })
          .map((el) => ({
            tag: el.tagName,
            class: el.className,
            text: el.textContent.slice(0, 80),
          })),
      );
      expect(overflow, `${language}, ${width}px`).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
});

test("navigation, English content, charts and technical overview work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.locator(".menu-button").click();
  await expect(page.locator("#template-mobile-menu")).toBeVisible();
  await page
    .locator('#template-mobile-menu a[href="./technology.html"]')
    .click();
  await expect(page).toHaveURL(/technology\.html$/);
  await expect(page.locator("h1")).toHaveText("Technology");
  await page.goto("./");
  const initialPath = await page.locator("#chart-line").getAttribute("d");
  await page.locator('[data-gas="CO2"]').click();
  await expect(page.locator("#gas-value")).toHaveText("24.7");
  expect(await page.locator("#chart-line").getAttribute("d")).not.toBe(
    initialPath,
  );
  await page.locator('[data-period="30"]').click();
  await expect(page.locator("#axis-end")).toHaveText("Day 30");
  await page.locator('[data-step="1"]').click();
  await expect(page.locator('[data-step="1"]')).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.locator('[data-step="0"]')).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.locator("#language")).toHaveCount(0);
  await expect(page.locator("h1")).toContainText("Online dissolved gas analysis");
  await expect(page.locator("#axis-end")).toHaveText("Day 30");
  await page.locator("#specs-button").click();
  await expect(page.locator("#information-dialog")).toBeVisible();
  await expect(page.locator("#information-title")).toContainText(
    "Laser DGA technical overview",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("#information-dialog")).toBeHidden();
});

test("form validates, previews hostile input as text, downloads and clears data", async ({
  page,
}) => {
  const requests = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") requests.push(request.url());
  });
  await page.goto("./");
  await page.locator(".contact-section [data-contact]").click();
  await page.locator(".form-submit").click();
  await expect(page.locator("#success-view")).toBeHidden();
  await page.locator('[name="name"]').fill("   ");
  await page.locator('[name="email"]').fill("test@example.com");
  await page.locator('[name="message"]').fill("Test project");
  await page.locator(".form-submit").click();
  await expect(page.locator("#success-view")).toBeHidden();
  const payload =
    '<img src=x onerror="window.xssExecuted=true"> & ?subject=injected';
  await page.locator('[name="name"]').fill("Security test");
  await page.locator('[name="message"]').fill(payload);
  await page.locator(".form-submit").click();
  await expect(page.locator("#success-view")).toBeVisible();
  await expect(page.locator("#enquiry-preview")).toContainText(payload);
  await expect(page.locator("#enquiry-preview img")).toHaveCount(0);
  expect(await page.evaluate(() => window.xssExecuted)).toBeUndefined();
  const emailLink = await page.locator("#send-email").getAttribute("href");
  expect(emailLink).toMatch(/^mailto:market@laser-dga\.com\?subject=/);
  expect(new URL(emailLink).searchParams.get("body")).toContain(payload);
  expect(new URL(emailLink).searchParams.getAll("subject")).toHaveLength(1);
  const downloaded = page.waitForEvent("download");
  await page.locator("#download-enquiry").click();
  expect((await downloaded).suggestedFilename()).toBe("laser-dga-enquiry.txt");
  expect(requests).toEqual([]);
  await page.keyboard.press("Escape");
  await page.locator(".contact-section [data-contact]").click();
  await expect(page.locator('[name="name"]')).toBeEmpty();
  await expect(page.locator('[name="email"]')).toBeEmpty();
  await expect(page.locator('[name="message"]')).toBeEmpty();
  expect(
    await page.evaluate(() => ({
      cookies: document.cookie,
      local: localStorage.length,
      session: sessionStorage.length,
    })),
  ).toEqual({ cookies: "", local: 0, session: 0 });
});

test("mobile form, focus trap and dismissal are accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("./");
  await page.locator(".menu-button").click();
  await page.locator(".contact-section [data-contact]").click();
  await expect(page.locator("#contact-dialog")).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () => !!document.activeElement?.closest("#contact-dialog"),
      ),
    ).toBe(true);
  }
  expect(
    await page
      .locator('[name="email"]')
      .evaluate((el) => getComputedStyle(el).fontSize),
  ).toBe("16px");
  await page.keyboard.press("Escape");
  await expect(page.locator("#contact-dialog")).toBeHidden();
  await expect(page.locator("#template-mobile-menu")).toBeHidden();
});

test("production page has no external requests, broken resources or CSP errors", async ({
  page,
}) => {
  const errors = [],
    external = [],
    failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("request", (request) => {
    if (!request.url().startsWith("http://127.0.0.1:4175/"))
      external.push(request.url());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) failed.push(response.url());
  });
  await page.goto("./");
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const img of document.images) {
      img.loading = "eager";
      await img.decode();
    }
  });
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
  expect(failed).toEqual([]);
  const csp = await page
    .locator('meta[http-equiv="Content-Security-Policy"]')
    .getAttribute("content");
  expect(csp).toContain("script-src 'self'");
  expect(csp).not.toContain("unsafe-");
  expect(csp).toContain("form-action 'none'");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "window.inlineExecuted=true";
    document.body.append(script);
  });
  expect(await page.evaluate(() => window.inlineExecuted)).toBeUndefined();
});

test("desktop, mobile, legacy URLs and modal pass automated accessibility checks", async ({
  page,
}) => {
  const results = [];
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("./");
    for (const lang of ["en", "ru"]) {
      if (lang === "ru") await expect(page.locator("#language")).toHaveCount(0);
      await waitForMotion(page);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      results.push({ viewport, lang, violations: result.violations });
    }
    if (viewport.width === 1440)
      await page.locator(".contact-section [data-contact]").click();
    else {
      await page.locator(".menu-button").click();
      await page.locator(".contact-section [data-contact]").click();
    }
    await waitForMotion(page);
    const modal = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    results.push({ viewport, lang: "ru-modal", violations: modal.violations });
  }
  await fs.writeFile(
    "docs/accessibility-results.json",
    JSON.stringify(results, null, 2),
  );
  for (const result of results)
    expect(
      result.violations,
      `${result.viewport.width}px ${result.lang}`,
    ).toEqual([]);
});

test("capture desktop and mobile evidence with legacy URLs", async ({
  page,
}) => {
  await fs.mkdir("docs/screenshots", { recursive: true });
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("./");
    await page.evaluate(() => document.fonts.ready);
    const name = viewport.width === 1440 ? "desktop" : "mobile";
    await page.screenshot({
      path: `docs/screenshots/${name}.png`,
      fullPage: true,
    });
    await page.screenshot({ path: `docs/screenshots/${name}-hero.png` });
    await expect(page.locator("#language")).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `docs/screenshots/${name}-ru.png`,
      fullPage: true,
    });
    await page.screenshot({ path: `docs/screenshots/${name}-ru-hero.png` });
  }
});

test.describe("Motion and icon behavior", () => {
  test.use({ reducedMotion: "no-preference" });

  test("motion runs, remains interruptible and respects preference changes", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./");
    await expect
      .poll(() =>
        page.evaluate(() =>
          document.getAnimations().some((a) => a.playState === "running"),
        ),
      )
      .toBe(true);
    // Reading content remains visible; only interactive changes animate.
    await expect(page.locator(".motion-pending")).toHaveCount(0);
    await page.locator(".about-copy").scrollIntoViewIfNeeded();
    await expect(page.locator(".about-copy")).not.toHaveClass(/motion-pending/);
    await expect
      .poll(() =>
        page
          .locator(".about-copy")
          .evaluate((element) => Number(getComputedStyle(element).opacity)),
      )
      .toBe(1);

    await page.locator(".menu-button").click();
    await expect(page.locator("#template-mobile-menu")).toBeVisible();
    await page.locator(".menu-button").click();
    await page.locator(".menu-button").click();
    await expect(page.locator(".menu-button")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(page.locator("#template-mobile-menu")).toBeVisible();
    await page.locator(".contact-section [data-contact]").click();
    await expect(page.locator("#contact-dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#contact-dialog")).toBeHidden();

    await page.locator('[data-gas="CO2"]').click();
    const during = await page.locator("#chart-line").getAttribute("d");
    await expect
      .poll(() => page.locator("#chart-line").getAttribute("d"))
      .not.toBe(during);
    await expect(page.locator("#gas-value")).toHaveText("24.7");
    expect(
      await page.evaluate(() =>
        document
          .getAnimations()
          .some(
            (animation) => animation.effect.getTiming().iterations === Infinity,
          ),
      ),
    ).toBe(false);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".motion-pending")).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document
              .getAnimations()
              .filter((animation) => animation.playState === "running").length,
        ),
      )
      .toBe(0);
    await page.locator(".menu-button").click();
    await page.locator(".contact-section [data-contact]").click();
    await page.keyboard.press("Escape");
    await expect(page.locator("#contact-dialog")).toBeHidden();
    expect(errors).toEqual([]);
  });

  test("icons use SVG and decorative emoji are absent", async ({
    page,
  }) => {
    await page.goto("./");
    for (const language of ["en", "ru"]) {
      if (language === "ru") await expect(page.locator("#language")).toHaveCount(0);
      expect(await page.locator("body").innerText()).not.toMatch(
        /[↗↑→▷✓✳−×]|\p{Emoji_Presentation}/u,
      );
      await expect(page.locator(".mayak-brand > svg")).toHaveCount(1);
      await expect(page.locator(".step-sign svg")).toHaveCount(3);
      await expect(page.locator(".dialog-close svg")).toHaveCount(2);
      await expect(page.locator("[data-site-navigation] img")).toHaveCount(1);
    }
  });

  test("content remains readable when JavaScript is unavailable", async ({
    browser,
  }) => {
    const page = await browser.newPage({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    await page.goto("http://127.0.0.1:4175/laser-dga-demo/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".motion-pending")).toHaveCount(0);
    await page.locator(".about-copy").scrollIntoViewIfNeeded();
    await expect(page.locator(".about-copy")).toBeVisible();
    expect(
      await page
        .locator(".about-copy")
        .evaluate((element) => getComputedStyle(element).opacity),
    ).toBe("1");
    await page.close();
  });
});

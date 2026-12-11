import { test, expect } from "@playwright/test";
import { waitForMotion } from "./motion-helpers";
test.use({ reducedMotion: "no-preference" });
test("approved motion works in the real site and a rapid chart change settles correctly", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await page.locator("[data-site-navigation]").waitFor();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "animation-name",
    "fadeSlideIn",
  );
  await page.locator(".dashboard").scrollIntoViewIfNeeded();
  for (const gas of ["CO2", "CH4", "CO", "C2H2", "CO2"])
    await page.locator(`button[data-gas="${gas}"]`).click();
  await waitForMotion(page);
  await expect(page.locator("#gas-value")).toHaveText("24.7");
  await expect(page.locator(".chart-endpoint")).toHaveCount(1);
  expect(
    (await page.locator("#chart-line").getAttribute("d")).includes("NaN"),
  ).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".motion-pending")).toHaveCount(0);
  await expect(page.locator("#language")).toHaveCount(0);
  await expect(page.locator("h1")).toContainText("Online dissolved gas analysis");
  await waitForMotion(page);
  expect(errors).toEqual([]);
});
test("prepared contact drafts receive approved feedback and remain actual drafts", async ({
  page,
}) => {
  await page.goto("contacts.html?lang=ru");
  await page.locator("#contact-name").fill("Test");
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator("#contact-message").fill("Monitoring enquiry");
  await page.getByRole("button", { name: "Prepare message" }).click();
  await expect
    .poll(() =>
      page
        .locator(".contact-draft")
        .evaluate((e) =>
          e.getAnimations().some((a) => a.playState === "running"),
        ),
    )
    .toBe(true);
  await waitForMotion(page);
  await expect(page.locator(".contact-draft a")).toHaveAttribute(
    "href",
    /^mailto:market@laser-dga.com/,
  );
});

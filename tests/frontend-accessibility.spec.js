import { test, expect } from "@playwright/test";
import { waitForMotion } from "./motion-helpers";

test("skip links move keyboard focus to content on each page type", async ({
  page,
}) => {
  for (const [route, target] of [
    ["index.html", "#product-heading"],
    ["contacts.html", "#content"],
    ["tcim-mayak.html", "#response"],
  ]) {
    await page.goto(route);
    await page
      .getByRole("link", { name: "Skip to content", exact: true })
      .focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(target)).toBeFocused();
  }
});

test("the mobile navigation contact link remains reachable in landscape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.goto("contacts.html");
  await page.getByRole("button", { name: "Open menu", exact: true }).focus();
  await page.keyboard.press("Enter");
  await waitForMotion(page);
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  const contact = page
    .locator("#template-mobile-menu")
    .getByRole("link", { name: "Contact the team", exact: true });
  await expect(contact).toBeFocused();
  expect(
    (await contact.boundingBox()).bottom ??
      (await contact.evaluate((e) => e.getBoundingClientRect().bottom)),
  ).toBeLessThanOrEqual(375);
});

test("preparing and clearing an enquiry puts focus at the next useful step", async ({
  page,
}) => {
  await page.goto("contacts.html");
  await page
    .getByRole("textbox", { name: "Name", exact: true })
    .fill("Engineer");
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("engineer@example.com");
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("Transformer monitoring enquiry");
  await page
    .getByRole("button", { name: "Prepare message", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Review your message", exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "Name", exact: true }),
  ).toBeFocused();
  await expect(
    page.getByRole("textbox", { name: "Name", exact: true }),
  ).toHaveValue("");
});

test("gas and period changes have a concise screen reader announcement", async ({
  page,
}) => {
  await page.goto("index.html");
  await page.locator('button[data-gas="CO2"]').click();
  await page.locator('button[data-period="7"]').click();
  await expect(page.getByRole("status")).toHaveText(
    "Illustrative trend: CO2, 24.7 ppm, 7 days.",
  );
});

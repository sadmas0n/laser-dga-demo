import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("Escape in a contact field keeps focus when the menu is closed", async ({
  page,
}) => {
  await page.goto("contacts.html");
  const name = page.getByRole("textbox", { name: "Name", exact: true });
  await name.fill("Transformer engineer");
  await page.keyboard.press("Escape");
  await expect(name).toBeFocused();
  await expect(name).toHaveValue("Transformer engineer");
});

test("Escape from an open navigation menu returns focus to its toggle", async ({
  page,
}) => {
  await page.goto("contacts.html");
  const toggle = page.getByRole("button", { name: "Open menu", exact: true });
  await toggle.click();
  const menu = page.locator("#template-mobile-menu");
  await menu.getByRole("link", { name: "Technology", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

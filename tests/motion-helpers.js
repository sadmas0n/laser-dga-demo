import { expect } from "@playwright/test";
export async function waitForMotion(page) {
  await page.evaluate(() => new Promise(requestAnimationFrame));
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.getAnimations().filter((a) => a.playState === "running")
            .length,
      ),
    )
    .toBe(0);
}

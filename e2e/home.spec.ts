import { expect, test } from "@playwright/test";

test("la home carga, tiene H1 y el menú se abre y cierra", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1.sr-only")).toContainText("GRAYBY");
  await expect(page.locator(".wb3")).toBeVisible();

  const menu = page.locator(".js-menu");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.dispatchEvent("click");
  await expect(page.locator(".wb3")).toHaveClass(/is-menu-open/);
  await page.keyboard.press("Escape");
  await expect(page.locator(".wb3")).not.toHaveClass(/is-menu-open/);
});

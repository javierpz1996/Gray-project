import { expect, test } from "@playwright/test";

test("la pantalla de gracias carga con el footer del home", async ({ page }) => {
  await page.goto("/gracias?libro=window-seat");

  await expect(page.getByText("Gracias por tu compra")).toBeVisible();
  await expect(page.locator(".wb3-footer--split")).toBeVisible();
});

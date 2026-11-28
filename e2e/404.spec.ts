import { expect, test } from "@playwright/test";

test("una URL inexistente muestra el 404 con footer y sin navbar", async ({
  page,
}) => {
  const response = await page.goto("/esta-url-no-existe");
  expect(response?.status()).toBe(404);

  await expect(page.getByText("Esta página no existe")).toBeVisible();
  await expect(page.getByRole("link", { name: "Volver al inicio" })).toBeVisible();
  await expect(page.locator(".wb3-footer--split")).toBeVisible();
  await expect(page.locator(".site-header-top")).toHaveCount(0);
});

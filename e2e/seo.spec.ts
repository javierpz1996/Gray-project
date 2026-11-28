import { expect, test } from "@playwright/test";

test("la home expone JSON-LD y canonical", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  const ld = page.locator('script[type="application/ld+json"]').first();
  await expect(ld).toBeAttached();
});

test("el sitemap incluye el catálogo de libros", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  expect(xml).toContain("/details-product");
  expect(xml).toContain("/documentos");
});

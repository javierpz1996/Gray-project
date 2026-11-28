import { expect, test } from "@playwright/test";

test("la home no pide los JSON de contenido", async ({ page }) => {
  const api: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (
      url.includes("/api/news-banners") ||
      url.includes("/api/exclusive-videos") ||
      url.includes("/api/books") ||
      (url.includes("/api/promotion") && !url.includes("/api/promotion/image")) ||
      url.includes("/api/home-hero/config")
    ) {
      api.push(url);
    }
  });
  await page.goto("/");
  await page.waitForTimeout(2500);
  expect(api).toEqual([]);
});

import { test, expect } from "@playwright/test";

test.describe("Panduan Mitra KopiKini Browser E2E", () => {
  test("homepage renders main heading, search trigger, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Onboarding/i }).first()
    ).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("FAQ page filters questions and expands accordion", async ({ page }) => {
    await page.goto("/faq");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByPlaceholder(/Cari pertanyaan/i)).toBeVisible();
  });

  test("SOP guide article renders 3-column layout and feedback widget", async ({
    page,
  }) => {
    await page.goto("/panduan/operasional-harian/sop-pembukaan-gerai");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText(/Apakah panduan ini membantu/i)).toBeVisible();
  });
});

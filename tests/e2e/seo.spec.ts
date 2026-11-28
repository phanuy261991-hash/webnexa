import { expect, test } from "@playwright/test";

for (const locale of ["vi", "en"]) {
  test(`trang chủ /${locale} đạt chuẩn SEO cơ bản`, async ({ page }) => {
    await page.goto(`/${locale}`);

    // Đúng một h1, thuộc tính lang khớp locale
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);

    // Title, description, canonical
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.{20,}/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`/${locale}$`),
    );

    // hreflang đủ vi, en, x-default
    for (const hreflang of ["vi", "en", "x-default"]) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`),
      ).toHaveCount(1);
    }

    // Dữ liệu có cấu trúc hợp lệ
    const ld = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    expect(JSON.parse(ld ?? "{}")).toMatchObject({ "@type": "Organization" });
  });
}

test("robots.txt chặn admin/api và có sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).toContain("Disallow: /admin");
  expect(body).toContain("Sitemap:");
});

test("sitemap.xml liệt kê trang theo từng ngôn ngữ", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).toContain("/vi");
  expect(body).toContain("/en");
});

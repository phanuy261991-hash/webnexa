import { expect, test } from "@playwright/test";

test("trang chủ tiếng Việt hiển thị đúng", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "NEXA Solution",
  );
  await expect(page.getByText("Trang đang được xây dựng.")).toBeVisible();
});

test("trang chủ tiếng Anh hiển thị đúng", async ({ page }) => {
  await page.goto("/en");
  await expect(
    page.getByText("This page is under construction."),
  ).toBeVisible();
});

// next-intl chuyển "/" theo ngôn ngữ trình duyệt (xem Q-26 trong docs/OPEN_QUESTIONS.md)
test.describe("đường dẫn gốc chuyển theo ngôn ngữ trình duyệt", () => {
  test.describe("trình duyệt tiếng Việt", () => {
    test.use({ locale: "vi-VN" });
    test("chuyển về /vi", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/vi$/);
    });
  });

  test.describe("trình duyệt tiếng Anh", () => {
    test.use({ locale: "en-US" });
    test("chuyển về /en", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/en$/);
    });
  });
});

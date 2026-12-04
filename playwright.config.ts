import { defineConfig, devices } from "@playwright/test";

const PORT = 4321;

/**
 * Playwright ở đây dùng để kiểm tra giao diện bằng ảnh chụp thật,
 * không phải để chạy bộ kiểm thử đầy đủ. Chạy trên bản đã build.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "pnpm build && pnpm preview --port 4321",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
});

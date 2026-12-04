// @ts-check
import process from "node:process";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Mặc định là tên miền thật. Bản xem thử trên GitHub Pages đặt qua biến môi trường
// (xem .github/workflows/deploy.yml): SITE_URL, BASE_PATH.
const SITE = process.env.SITE_URL ?? "https://nexamed.vn";
const BASE = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site: SITE,
  base: BASE,
  // Xuất HTML tĩnh: nội dung nằm sẵn trong HTML cho máy tìm kiếm và AI đọc
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/cam-on") && !page.includes("/404"),
      // Ngày cập nhật giúp máy tìm kiếm biết trang nào vừa đổi
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

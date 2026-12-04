// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Tên miền thật, dùng cho canonical, sitemap và Open Graph
const SITE = "https://nexamed.vn";

export default defineConfig({
  site: SITE,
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

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Trỏ next-intl tới file cấu hình request (đọc locale và messages)
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Không lộ header X-Powered-By ra ngoài
  poweredByHeader: false,
};

export default withNextIntl(nextConfig);

import { z } from "zod";

/*
 * Biến môi trường CÔNG KHAI (an toàn để lộ ra trình duyệt). Chỉ chứa NEXT_PUBLIC_*.
 * TUYỆT ĐỐI không đặt secret ở đây. Secret đọc qua src/lib/env.server.ts (xem docs/SECURITY.md).
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url(),
});

// Bản dev có giá trị mặc định; bản production bắt buộc phải khai báo domain thật
const devDefaultSiteUrl =
  process.env.NODE_ENV === "production" ? undefined : "http://localhost:3000";

export const publicEnv = publicSchema.parse({
  // Phải truy cập tĩnh process.env.NEXT_PUBLIC_* để Next.js thay giá trị khi build
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? devDefaultSiteUrl,
});

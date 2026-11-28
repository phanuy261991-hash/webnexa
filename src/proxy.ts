import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

// Next.js 16 đổi tên middleware thành proxy. Tự chuyển hướng và nhận diện locale.
export default createMiddleware(routing);

export const config = {
  // Bỏ qua api, admin, tài nguyên nội bộ và file tĩnh (có dấu chấm)
  matcher: "/((?!api|admin|_next|_vercel|.*\\..*).*)",
};

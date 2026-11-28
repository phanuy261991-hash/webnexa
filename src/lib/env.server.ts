import "server-only";
import { z } from "zod";

/*
 * Nơi DUY NHẤT đọc secret từ process.env. File này chỉ chạy trên server (server-only):
 * import từ Client Component sẽ báo lỗi build. Chỉ các biến khai báo ở đây mới được giữ lại
 * (Zod bỏ qua biến lạ). Không log, không trả giá trị này ra response. Xem docs/SECURITY.md.
 *
 * Hiện để optional vì feature chưa có; chuyển sang bắt buộc khi feature tương ứng được làm.
 */
const serverSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  AUTH_SECRET: z
    .string()
    .min(32, "AUTH_SECRET phải dài tối thiểu 32 ký tự")
    .optional(),
  MAIL_FROM: z.string().min(1).optional(),
  MAIL_TO: z.string().min(1).optional(),
});

export const serverEnv = serverSchema.parse(process.env);

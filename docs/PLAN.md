# PLAN: Lộ trình phát triển

Thứ tự theo phụ thuộc kỹ thuật, làm tuần tự. Chi tiết việc ở [TASK.md](TASK.md), yêu cầu ở [PRD/](PRD/). Khi đổi thứ tự hoặc phạm vi, ghi vào [DECISIONS.md](DECISIONS.md).

| Giai đoạn | Mục tiêu | PRD | Điều kiện để bắt đầu |
|---|---|---|---|
| 0. Chuẩn bị | Chốt mục P1, `git init`, khởi tạo Next.js + công cụ | — | Q-01 đến Q-04, Q-21 |
| 1. Trang chung | Duyệt sơ đồ trang → **duyệt mockup (D-41)** → layout (header, footer, chuyển ngôn ngữ), trang chủ, trang liên hệ; SEO và hiệu suất | 01, 03 | Q-15, Q-16, Q-22, Q-25, Q-28, Q-30 |
| 1b. Trang sản phẩm | NEXA Med: mockup → code; từ khóa riêng (D-40) | 01 | Q-27, Q-31; giai đoạn 1 xong |
| 2. Form liên hệ | Form, lưu Postgres, gửi email, chống spam | 03 | Q-11, Q-12; Postgres + Drizzle chạy |
| 3. Đăng nhập | Auth.js, vai trò admin/editor, bảo vệ route admin | 04 | Q-05, Q-06, Q-13 |
| 4. Blog | Admin viết/xuất bản bài VI/EN, trang blog công khai, ISR | 02, 05 | Giai đoạn 3 xong; Q-07, Q-08, Q-09 |
| 5. Admin lead + người dùng | Xem lead, quản lý tài khoản | 06 | Giai đoạn 2 và 3 xong |
| 6. Nội dung sản phẩm | Admin sửa nội dung các section trang sản phẩm | 05 | Q-10; giai đoạn 1 và 3 xong |
| 7. Triển khai | Docker, Nginx, SSL, backup, CI/CD | — | Q-17 đến Q-19 |

## Nguyên tắc

- Không bắt đầu giai đoạn khi còn mục "điều kiện" chưa chốt; hỏi người dùng trước.
- **Mọi giao diện: dựng mockup và được người dùng duyệt trước khi code (D-41).**
- Phạm vi admin lớn: không làm nhiều giai đoạn admin song song.
- Mỗi giai đoạn xong phải: `pnpm lint` và `pnpm typecheck` đạt, cập nhật TASK, CURRENT, CHANGELOG.
- Thêm sản phẩm mới (NEXA Edu, NEXA ERM) là giai đoạn sau 7, theo hướng dẫn trong [ARCHITECTURE.md](ARCHITECTURE.md).

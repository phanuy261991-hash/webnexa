# Open Questions

Các mục chưa chốt. Agent không tự chọn: phải hỏi người dùng (nên hỏi dạng trắc nghiệm kèm giải thích ưu/nhược). Khi chốt: ghi vào [DECISIONS.md](DECISIONS.md), xóa mục khỏi đây, cập nhật docs liên quan, thêm dòng vào CHANGELOG.md.

Mức ưu tiên: P1 = cần chốt trước khi viết code; P2 = trước khi làm feature liên quan; P3 = có thể để sau.

## P1: cần chốt trước khi khởi tạo dự án

| # | Mục | Ghi chú |
|---|---|---|
| Q-01 | Version thật của Next.js, Tailwind, Drizzle, Auth.js, next-intl, Tiptap, Node.js | Chính sách đã chốt (D-21): bản stable mới nhất lúc khởi tạo. Còn lại: tra npm registry khi khởi tạo, kiểm tra tương thích, ghi version thật vào CLAUDE.md |
| Q-03 | Tên script migration DB (đề xuất `db:generate`, `db:migrate`) | Cần để cập nhật Dev Commands |

## P2: trước khi làm feature liên quan

| # | Mục | Feature |
|---|---|---|
| Q-05 | Đăng nhập: email + mật khẩu hay thêm OAuth; thuật toán băm (argon2/bcrypt) | auth |
| Q-06 | Cách tạo tài khoản admin đầu tiên (seed script hay trang cài đặt) | auth |
| Q-07 | Nơi lưu ảnh upload: ổ đĩa VPS hay object storage; giới hạn dung lượng/loại file | blog, products |
| Q-08 | Hành vi khi bài blog chỉ có một ngôn ngữ (ẩn, hiện bản còn lại, hay bắt buộc đủ hai) | blog, i18n |
| Q-09 | Slug bài viết dùng chung hay riêng từng ngôn ngữ | blog, i18n |
| Q-10 | Danh sách section và trường sửa được của từng trang sản phẩm | products |
| Q-11 | Chống spam form: honeypot hay Cloudflare Turnstile; giới hạn tần suất bao nhiêu | leads |
| Q-12 | Gửi email bằng Resend hay SMTP riêng; địa chỉ nhận thông báo lead | leads |
| Q-13 | Route `/admin` có tiền tố locale không; giao diện admin có song ngữ không | admin |
| Q-14 | Thời gian revalidate dự phòng của ISR (giây) | render |
| Q-15 | Thông tin thương hiệu: logo, bảng màu, font, domain chính thức | giao diện |
| Q-16 | Nội dung chính: thông điệp, tính năng NEXA Med, thông tin liên hệ công ty | nội dung |

## P3: có thể để sau

| # | Mục |
|---|---|
| Q-17 | Nhà cung cấp VPS, cấu hình Docker/Nginx, SSL |
| Q-18 | CI/CD (GitHub Actions hay thủ công) |
| Q-19 | Chiến lược backup Postgres và lịch backup |
| Q-20 | Analytics (Google Analytics, Plausible hay không dùng) và banner cookie |
| Q-21 | Remote repo (GitHub/GitLab/khác) và quy tắc nhánh; hiện đã `git init` nhánh `main`, chưa có remote |

## Đã chốt trong phiên 1 (xem DECISIONS.md)

Cách render (ISR), quyền editor, mức sửa nội dung sản phẩm, ESLint + Prettier, trạng thái bài viết `draft`/`published`, chính sách version (D-21), Vitest + Playwright (D-22), quy ước đặt tên + comment tiếng Việt (D-23), `git init` (D-24).
